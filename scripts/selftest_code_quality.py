#!/usr/bin/env python3
"""Manual compiler, lint and Python checks for the project kit.

    selftest_code_quality.py [--python-only | --python-coverage | --staged-secrets | --working-tree-secrets]
"""
import json
import os
import re
import shutil
import signal
import stat
import subprocess
import sys
import tempfile
from pathlib import Path
from xml.parsers import expat

SKIP_DIRS = {
    "node_modules", ".git", "dist", "build", ".next", "out", "coverage",
    ".venv", "venv", "__pycache__", ".mypy_cache", ".ruff_cache", ".pytest_cache",
    ".remember", ".cursor", ".cloudflare", ".wrangler", ".qlty",
}
JS_SUFFIXES = {".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".mts", ".cts"}
KIT_SCRIPTS = {
    "scripts/selftest_code_quality.py",
    "scripts/selftest_claude_settings.py", "scripts/validate.py",
    "eslint.config.mjs", "scripts/check-code-quality.mjs",
    "scripts/ci-select.mjs",
    "scripts/ci-select-inputs.mjs",
}


def application_sources(root: Path) -> list[str]:
    """First-party code, excluding the kit's runner and test fixtures."""
    listed = git_candidates(root)
    candidates = walk_candidates(root) if listed is None else listed
    found = []
    for relative in candidates:
        path = root / relative
        parts = tuple(relative.split("/"))
        if (not os.path.lexists(path) or path.is_dir() or skipped_directory(parts[:-1])
                or relative in KIT_SCRIPTS or path.suffix not in JS_SUFFIXES | {".py", ".pyi"}
                or "tests" in parts[:-1] or "__tests__" in parts[:-1]
                or parts[:2] == ("db", "tests") or path.name.startswith("test_")
                or ".test." in path.name or ".spec." in path.name or ".config." in path.name):
            continue
        found.append(relative)
    return found


def project_tests(root: Path) -> bool:
    """An empty scaffold is the only project whose tests check can be inapplicable."""
    listed = git_candidates(root)
    for relative in walk_candidates(root) if listed is None else listed:
        path = Path(relative)
        if skipped_directory(tuple(path.parts[:-1])):
            continue
        if (path.name.startswith("test_") and path.suffix == ".py"
                or path.name.endswith("_test.py")
                or any(marker in path.name for marker in (".test.", ".spec."))
                and path.suffix in JS_SUFFIXES):
            return True
    return False
def run(root: Path, command: list[str], timeout: int = 300) -> int:
    """Run one check in its own process group, niced, and close the group
    afterwards so a test runner's background children cannot outlive it."""
    target = root / command[0]
    if not shutil.which(command[0]) and not (target.is_file() and (os.name == "nt" or os.access(target, os.X_OK))):
        print(f"code-quality: BLOCKED - executable not found or not runnable: {command[0]}", file=sys.stderr)
        return 2
    windows = os.name == "nt"
    if not windows and shutil.which("nice"):
        command = ["nice", "-n", "10", *command]
    try:
        proc = subprocess.Popen(command, cwd=root, start_new_session=not windows,
                                creationflags=getattr(subprocess, "CREATE_NEW_PROCESS_GROUP") if windows else 0)
    except OSError as error:
        print(f"code-quality: BLOCKED - {error}", file=sys.stderr)
        return 2
    try:
        return proc.wait(timeout=timeout)
    except subprocess.TimeoutExpired:
        print(f"code-quality: BLOCKED - over {timeout} s; move slow suites to CI", file=sys.stderr)
        if windows:
            subprocess.run(["taskkill", "/T", "/F", "/PID", str(proc.pid)], capture_output=True, check=False)
        return 2
    finally:
        if not windows:
            try:
                os.killpg(proc.pid, signal.SIGKILL)
            except (ProcessLookupError, PermissionError):
                pass
        if proc.poll() is None:
            proc.kill()
        proc.wait(timeout=15)


def git_candidates(root: Path) -> list[str] | None:
    """Tracked files plus untracked, unignored ones: the set the commit gate
    fingerprints. None when the folder is not a Git repository or Git fails."""
    try:
        result = subprocess.run(["git", "ls-files", "-z", "-co", "--exclude-standard"], cwd=root,
                                capture_output=True, timeout=60, check=False)
    except (OSError, subprocess.SubprocessError):
        return None
    if result.returncode:
        return None
    try:
        top = subprocess.run(["git", "rev-parse", "--show-toplevel"], cwd=root, capture_output=True,
                             timeout=60, check=False)
        ignored = subprocess.run(["git", "check-ignore", "-q", "."], cwd=root, capture_output=True,
                                 timeout=60, check=False).returncode == 0
    except (OSError, subprocess.SubprocessError):
        return None
    inside = top.returncode == 0 and Path(top.stdout.decode("utf-8", errors="surrogateescape").strip()).resolve() != root.resolve()
    if inside and ignored:  # a folder an enclosing repository ignores: Git lists nothing, so walk instead
        return None
    return sorted({item.decode("utf-8", errors="surrogateescape") for item in result.stdout.split(b"\0") if item})


def skipped_directory(parts: tuple[str, ...]) -> bool:
    """True when any directory on the path is one source discovery skips."""
    return any(name in SKIP_DIRS or (index and parts[index - 1] == ".claude"
                                      and name in {"hooks-state", "worktrees"})
               for index, name in enumerate(parts))


def walk_candidates(root: Path) -> list[str]:
    """Every file under the folder, skipping the directories discovery skips."""
    found: list[str] = []
    for directory, folders, files in os.walk(root):
        parent = Path(directory)
        excluded = SKIP_DIRS
        if parent.name == ".claude":
            excluded = excluded | {"hooks-state", "worktrees"}
        folders[:] = sorted(set(folders) - excluded)
        for folder in folders:
            path = parent / folder
            if path.is_symlink():
                raise ValueError(f"Source discovery cannot check directory symlink {path.relative_to(root)}")
        found.extend((parent / name).relative_to(root).as_posix() for name in sorted(files))
    return found


def source_lanes(root: Path) -> tuple[list[str], bool]:
    """Python sources and whether JavaScript exists, from the files the commit
    gate fingerprints; outside a Git repository, from every file on disk."""
    python_sources = []
    has_js = False
    listed = git_candidates(root)
    candidates = walk_candidates(root) if listed is None else listed
    for relative in candidates:
        parts = tuple(relative.split("/"))
        path = root / relative
        if skipped_directory(parts[:-1]) or not os.path.lexists(path):
            continue
        if listed is not None and path.is_symlink() and path.is_dir():
            if not skipped_directory(parts):
                raise ValueError(f"Source discovery cannot check directory symlink {relative}")
            continue
        if relative in KIT_SCRIPTS or path.is_dir():
            continue
        if path.suffix in JS_SUFFIXES:
            has_js = True
        if path.suffix in {".py", ".pyi"}:
            if path.is_symlink():
                raise ValueError(f"Python source discovery cannot check symlink {relative}")
            python_sources.append(relative)
    return python_sources, has_js


def python_executable(*folders: Path) -> str:
    """The first .venv interpreter among the folders, else this interpreter."""
    for folder in folders:
        environment = folder / ".venv"
        launcher = environment / ("Scripts/python.exe" if os.name == "nt" else "bin/python")
        if environment.is_dir() and not launcher.is_file():
            raise ValueError(f"{environment} has no Python interpreter")
        if environment.is_dir():
            return str(launcher)
    return sys.executable


def pytest_report_counts(report: Path) -> tuple[int, int]:
    """Count executed and skipped cases in pytest's newly written JUnit report.

    Reject document type and entity declarations before parsing test output.
    """
    parser = expat.ParserCreate()
    passing = 0
    skipped = 0
    in_case = False
    marked = False

    def reject(*_args: object) -> None:
        raise ValueError("pytest report contains a DTD or entity")

    def start(name: str, _attributes: dict[str, str]) -> None:
        nonlocal passing, skipped, in_case, marked
        if name == "testcase":
            in_case = True
            marked = False
            passing += 1
        elif in_case and name in ("skipped", "failure", "error") and not marked:
            marked = True
            passing -= 1
            if name == "skipped":
                skipped += 1

    def end(name: str) -> None:
        nonlocal in_case
        if name == "testcase":
            in_case = False

    parser.StartElementHandler = start
    parser.EndElementHandler = end
    parser.StartDoctypeDeclHandler = reject
    parser.EntityDeclHandler = reject
    parser.ExternalEntityRefHandler = lambda *_args: 0
    with report.open("rb") as stream:
        while chunk := stream.read(65536):
            parser.Parse(chunk, False)
    parser.Parse(b"", True)
    return passing, skipped


def check_python(root: Path, sources: list[str], coverage: bool = False) -> int:
    if not sources:
        print("Python code-quality: NOT APPLICABLE - no first-party Python sources.")
        return 0
    config = root / "pyproject.toml"
    if not config.is_file():
        print("Python code-quality: BLOCKED - missing pyproject.toml.", file=sys.stderr)
        return 1
    python = python_executable(root)
    report = root / "reports" / "pytest-executed.xml"
    if report.is_symlink() or report.parent.is_symlink():
        print("Python code-quality: BLOCKED - pytest report cannot use a symlink.", file=sys.stderr)
        return 2
    report.parent.mkdir(exist_ok=True)
    report.unlink(missing_ok=True)
    pytest = [python, "-m", "pytest", "-q", f"--junitxml={report}"]
    if coverage:
        output = root / "coverage"
        if any(path.is_symlink() for path in (output, output / "python.json", output / ".coverage")):
            print("Python code-quality: BLOCKED - coverage output cannot use a symlink.", file=sys.stderr)
            return 1
        try:
            output.mkdir(exist_ok=True)
        except OSError as error:
            print(f"Python code-quality: BLOCKED - {error}", file=sys.stderr)
            return 1
        pytest.extend(["--cov=.", "--cov-report=term-missing", "--cov-report=json:coverage/python.json"])
    commands = [
        [python, "-m", "mypy", "--config-file", str(config), "--strict",
         "--disallow-any-explicit", "--", *sources],
        [python, "-m", "ruff", "check", "--config", str(config), "--", *sources],
    ]
    commands.append(pytest)
    for command in commands:
        result = run(root, command)
        if result:
            return result
    try:
        executed, skipped = pytest_report_counts(report)
    except (OSError, ValueError, expat.ExpatError):
        print("Python code-quality: BLOCKED - pytest execution report is missing or malformed.", file=sys.stderr)
        return 2
    if skipped:
        print(f"Python code-quality: BLOCKED - pytest skipped {skipped} selected test(s).", file=sys.stderr)
        return 2
    if executed < 1:
        print("Python code-quality: BLOCKED - pytest executed no passing tests.", file=sys.stderr)
        return 2
    print(f"Python code-quality: PASS - static checks and pytest for {len(sources)} files.")
    return 0


def staged_secret_command(definition: object) -> tuple[list[str], str]:
    """Accept only the native staged scan form and return its rule source."""
    if not isinstance(definition, dict) or definition.get("cwd", ".") != ".":
        raise ValueError("staged secrets must run at repository-root cwd")
    argv = definition.get("changed_command")
    if (not isinstance(argv, list) or not argv or not all(isinstance(part, str) and part.strip() and "\0" not in part for part in argv)
            or argv[:2] != ["gitleaks", "git"] or argv[-1] != "."):
        raise ValueError("staged secrets must use gitleaks git with repository-root target '.'")
    booleans = {"--pre-commit", "--staged", "--redact", "--ignore-gitleaks-allow",
                "--no-banner", "--no-color", "--verbose"}
    values, seen, index = {}, set(), 2
    while index < len(argv) - 1:
        flag = argv[index]
        if flag in seen:
            raise ValueError("staged secrets must not duplicate " + flag)
        seen.add(flag)
        if flag in booleans:
            index += 1
        elif flag in {"--config", "--exit-code"} and index + 1 < len(argv) - 1:
            values[flag] = argv[index + 1]
            index += 2
        else:
            raise ValueError("unsupported staged secrets argument: " + flag)
    required = {"--pre-commit", "--staged", "--redact", "--ignore-gitleaks-allow", "--config", "--exit-code"}
    if missing := required - seen:
        raise ValueError("staged secrets needs " + ", ".join(sorted(missing)))
    if not re.fullmatch(r"[1-9][0-9]{0,2}", values["--exit-code"]) or int(values["--exit-code"]) > 255:
        raise ValueError("staged secrets needs a nonzero exit code from 1 to 255")
    path = values["--config"]
    if (re.match(r"[A-Za-z]:", path) or path.startswith(("~", "-", "/")) or any(part in {"", ".", ".."} for part in path.split("/"))
            or re.search(r"[\\\\:$`;&|<>*?{}\[\]\x00-\x1f\x7f]", path)):
        raise ValueError("staged secrets config must be a literal relative path inside the repository")
    return list(argv), path


def secret_config_blob(root: Path, revision: str, relative: str) -> bytes | None:
    """Read a regular config blob from the given commit, or from the index."""
    args = (["ls-tree", "-z", revision, "--", relative] if revision
            else ["ls-files", "-z", "--stage", "--", relative])
    entry = subprocess.check_output(["git", *args], cwd=root, timeout=30)
    if not entry:
        return None
    pattern = (rb"100(?:644|755) blob [0-9a-f]{40,64}\t[^\x00]+\x00" if revision
               else rb"100(?:644|755) [0-9a-f]{40,64} 0\t[^\x00]+\x00")
    if not re.fullmatch(pattern, entry):
        raise ValueError(f"{relative} must be a regular Gitleaks configuration file")
    return subprocess.check_output(["git", "show", f"{revision}:{relative}"], cwd=root, timeout=30)


def staged_secret_definition(blob: bytes | None) -> object:
    declaration = json.loads(blob) if blob is not None else None
    code_checks = declaration.get("code_checks") if isinstance(declaration, dict) else None
    checks = code_checks.get("checks") if isinstance(code_checks, dict) else None
    return checks.get("secrets") if isinstance(checks, dict) else None


def staged_secrets(root: Path) -> int:
    """Scan the staged changes using the rules already in force."""
    commit = subprocess.run(["git", "rev-parse", "--verify", "--quiet", "HEAD"],
                            cwd=root, capture_output=True, timeout=30, check=False)
    if commit.returncode not in (0, 1):
        raise ValueError("could not read the repository's HEAD")
    head = commit.stdout.decode("ascii").strip()
    config = "scripts/validate.config.json"
    definition = staged_secret_definition(secret_config_blob(root, head, config)) if head else None
    if definition is None:
        definition = staged_secret_definition(secret_config_blob(root, "", config))
    argv, relative = staged_secret_command(definition)
    tracked = subprocess.check_output(["git", "ls-files", "-z", "--cached"], cwd=root, timeout=30)
    if (any(path.rsplit(b"/", 1)[-1] == b".gitleaksignore" for path in tracked.split(b"\0"))
            or os.path.lexists(root / ".gitleaksignore")):
        raise ValueError(".gitleaksignore could hide findings")
    rules = secret_config_blob(root, head, relative) if head else None
    if rules is None:
        rules = secret_config_blob(root, "", relative)
    if not rules:
        raise ValueError(f"{relative} must contain the Gitleaks rules")
    with tempfile.TemporaryDirectory(prefix="house-staged-gitleaks-") as folder:
        snapshot = Path(folder) / ".gitleaks.toml"
        snapshot.write_bytes(rules)
        empty_ignore = Path(folder) / ".gitleaksignore"
        empty_ignore.touch()
        argv[argv.index("--config") + 1] = str(snapshot)
        argv[-1:-1] = ["--gitleaks-ignore-path", str(empty_ignore)]
        return run(root, argv, timeout=90)


def working_tree_scan_file(root: Path, relative: str) -> Path:
    path = root / relative
    if path.resolve() != path or not path.is_file():
        raise ValueError(f"{relative} must be a regular file in the Git working tree")
    return path


def committed_scan_file(root: Path, relative: str) -> bytes:
    """The committed version, so an uncommitted edit cannot hide a finding; the
    working file only while no commit holds one."""
    head = subprocess.run(["git", "rev-parse", "--verify", "--quiet", "HEAD"],
                          cwd=root, capture_output=True, timeout=30, check=False)
    if head.returncode not in (0, 1):
        raise ValueError("could not read the repository's HEAD")
    blob = secret_config_blob(root, "HEAD", relative) if head.returncode == 0 else None
    return blob if blob is not None else working_tree_scan_file(root, relative).read_bytes()


def working_tree_secrets(root: Path, *, verbose: bool = False) -> int:
    """Scan current bytes for tracked and unignored files, using the committed rules."""
    prefix = subprocess.check_output(["git", "rev-parse", "--show-prefix"], cwd=root, timeout=30)
    if prefix.strip():
        raise ValueError("the working-tree secrets scan must run from the Git root")
    candidates = git_candidates(root)
    if candidates is None:
        raise ValueError("could not list Git working-tree files")
    if (any(Path(name).name == ".gitleaksignore" for name in candidates)
            or os.path.lexists(root / ".gitleaksignore")):
        raise ValueError(".gitleaksignore could hide findings")

    config = "scripts/validate.config.json"
    declaration = staged_secret_definition(committed_scan_file(root, config))
    if declaration is None:  # the commit predates the scan's declaration
        declaration = staged_secret_definition(working_tree_scan_file(root, config).read_bytes())
    staged, relative = staged_secret_command(declaration)
    rules = committed_scan_file(root, relative)

    with tempfile.TemporaryDirectory(prefix="house-working-tree-gitleaks-") as folder:
        tree = Path(folder) / "tree"
        tree.mkdir()
        for name in candidates:
            source = root / name
            try:
                mode = source.lstat().st_mode
            except (FileNotFoundError, NotADirectoryError):
                continue  # Git still lists tracked files deleted from the working tree.
            if not stat.S_ISREG(mode) or source.resolve() != source:
                continue  # Match native Gitleaks: do not traverse links or special files.
            destination = tree / name
            destination.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(source, destination, follow_symlinks=False)

        snapshot = Path(folder) / ".gitleaks.toml"
        snapshot.write_bytes(rules)
        empty_ignore = Path(folder) / ".gitleaksignore"
        empty_ignore.touch()
        argv = ["gitleaks", "dir", *(flag for flag in staged[2:-1] if flag not in {"--pre-commit", "--staged"}),
                "--gitleaks-ignore-path", str(empty_ignore), "."]
        if verbose and "--verbose" not in argv:
            argv.insert(-1, "--verbose")
        argv[argv.index("--config") + 1] = str(snapshot)
        return run(tree, argv)


def javascript_lane(root: Path) -> int | None:
    """Run the kit's checker or the project's existing native commands."""
    script = root / "scripts" / "check-code-quality.mjs"
    if script.is_file():
        return run(root, ["node", str(script)])
    try:
        config = json.loads((root / "scripts" / "validate.config.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        config = {}
    declared = config.get("code_checks") if isinstance(config, dict) else None
    checks = declared.get("checks") if isinstance(declared, dict) else None
    if not checks:
        print("code-quality: JavaScript lane skipped - scripts/check-code-quality.mjs is absent and "
              "scripts/validate.config.json declares no code_checks.")
        return None
    if not isinstance(checks, dict):
        raise ValueError("code_checks.checks must be an object")
    result = None
    for name, definition in checks.items():
        if name == "secrets":
            continue
        if name == "tests" and not application_sources(root) and not project_tests(root):
            print("code-quality: tests not applicable to an empty scaffold.")
            continue
        if not isinstance(definition, dict):
            raise ValueError(f"code_checks.{name} must be an object")
        command = definition.get("command")
        if not isinstance(command, list) or not command or not all(
            isinstance(part, str) and part.strip() and "\0" not in part for part in command
        ):
            raise ValueError(f"code_checks.{name} needs a native command")
        folder = definition.get("cwd", ".")
        timeout = definition.get("timeout", 600)
        if not isinstance(folder, str) or type(timeout) is not int or timeout <= 0:
            raise ValueError(f"code_checks.{name} has an invalid cwd or timeout")
        cwd = (root / folder).resolve()
        if not cwd.is_relative_to(root.resolve()):
            raise ValueError(f"code_checks.{name} cwd must be inside the project")
        argv = list(command)
        if argv[0] == "<python>":
            argv[0] = python_executable(cwd, root)
        code = run(cwd, argv, timeout)
        if code:
            return code
        result = 0
    return result


def main() -> int:
    root = Path(__file__).resolve().parents[1]
    argv = sys.argv[1:]
    if argv in (["--staged-secrets"], ["--working-tree-secrets"], ["--working-tree-secrets", "--verbose"]):
        try:
            if argv == ["--staged-secrets"]:
                return staged_secrets(root)
            return working_tree_secrets(root, verbose="--verbose" in argv)
        except (OSError, ValueError, subprocess.SubprocessError) as error:
            print(f"{argv[0][2:]}: BLOCKED - {error}", file=sys.stderr)
            return 2
    python_only = argv in (["--python-only"], ["--python-coverage"])
    if argv and not python_only:
        print("Usage: selftest_code_quality.py "
              "[--python-only | --python-coverage | --staged-secrets | --working-tree-secrets]", file=sys.stderr)
        return 2
    try:
        sources, has_js = source_lanes(root)
        js_result: int | None = 0
        if not python_only and has_js:
            js_result = javascript_lane(root)
        python_result = check_python(root, sources, coverage=argv == ["--python-coverage"])
    except (OSError, ValueError) as error:
        print(f"code-quality: BLOCKED - {error}", file=sys.stderr)
        return 1
    result = (js_result or 0) or python_result
    if not result:
        ran_js = has_js and not python_only and js_result is not None
        outcome = "passed" if sources or ran_js else "not-applicable"
        print(f"selftest-outcome: {outcome}")
    return result


if __name__ == "__main__":
    sys.exit(main())
