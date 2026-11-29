
import subprocess

from core.validator import validate_target


def discover_host(target):
    if not validate_target(target):
        return "INVALID TARGET"

    try:
        result = subprocess.run(
            ["ping", "-4", "-n", "-c", "1", "-W", "1", target],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            timeout=3
        )

        if result.returncode == 0:
            return "REACHABLE"
        elif result.returncode == 1:
            return "NO ICMP REPLY"
        else:
            return "DISCOVERY ERROR"

    except subprocess.TimeoutExpired:
        return "TIMEOUT"
    except OSError:
        return "DISCOVERY UNAVAILABLE"
