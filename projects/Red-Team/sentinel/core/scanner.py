import socket
import errno
from concurrent.futures import ThreadPoolExecutor

from core.services import identify_service


def scan_port(target, port):
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as connection:
        connection.settimeout(1.0)
        result = connection.connect_ex((target, port))

        if result == 0:
            return "OPEN"
        elif result == errno.ECONNREFUSED:
            return "CLOSED"
        else:
            return "UNKNOWN"


def build_result(target, port):
    status = scan_port(target, port)
    service = identify_service(port)

    return {
        "port": port,
        "protocol": "TCP",
        "status": status,
        "service": service
    }



def scan_ports(target, ports):
    results = []

    with ThreadPoolExecutor(max_workers=4) as executor:
        futures = []

        for port in ports:
            future = executor.submit(build_result, target, port)
            futures.append(future)

        for future in futures:
            results.append(future.result())

    return results
