import argparse
import time

from core.discovery import discover_host
from core.scanner import scan_ports
from core.validator import validate_target, validate_port
from utils.exporter import (
    build_report,
    export_json,
    export_html
)
from utils.interface import (
    console,
    show_banner,
    show_results,
    show_summary,
    show_info,
    show_success,
    show_warning
)
VERSION = "1.0.0"


def main():
    parser = argparse.ArgumentParser(
        prog="Sentinel",
        description="Offensive Network Reconnaissance Framework",
        epilog="Developed by Fernando Arana | WFA08"
    )

    parser.add_argument(
        "-d",
        "--discover",
        action="store_true",
        help="Perform ICMP host discovery before scanning"
)

    parser.add_argument(
        "-t",
        "--target",
        required=True,
        help="Authorized target IPv4 address"
    )

    parser.add_argument(
        "-p",
        "--ports",
        required=True,
        help="Comma-separated TCP ports"
    )

    parser.add_argument(
        "-v",
        "--version",
        action="version",
        version=f"Sentinel v{VERSION}"
    )

    parser.add_argument(
        "--json",
        action="store_true",
        help="Export scan results to a JSON report"
    )

    parser.add_argument(
        "--html",
        action="store_true",
        help="Export scan results to an HTML report"
    )

    args = parser.parse_args()
    target = args.target

    try:
        ports = [int(port) for port in args.ports.split(",")]
    except ValueError:
        parser.error("Ports must be comma-separated integers.")

    if not validate_target(target):
        parser.error("Invalid IPv4 address.")
    
    for port in ports:
        if not validate_port(port):
            parser.error(f"Invalid port: {port}")

    show_banner(VERSION)

    show_info(f"Target: {target}")
    show_info(f"Ports to scan: {len(ports)}")
    show_success("Target validation successful.")
    
    if args.discover:
        show_info("Performing ICMP host discovery...")

        host_status = discover_host(target)

        if host_status == "REACHABLE":
            show_success(f"Host status: {host_status}")
        else:
            show_warning(f"Host status: {host_status}")
            show_warning("ICMP reachability could not be confirmed.")
    show_info("Starting concurrent TCP Connect scan...")
    show_info("Worker threads: up to 4")

    with console.status(
        "[bold cyan]Scanning target...",
        spinner="dots"
    ):
        start_time = time.perf_counter()

        results = scan_ports(target, ports)

        end_time = time.perf_counter()

    elapsed_time = end_time - start_time
    show_results(results)
    show_summary(results, elapsed_time)

    exit_code = 0

    if args.json or args.html:
        report = build_report(
            target,
            results,
            elapsed_time,
            VERSION
        )


        if args.json:
            try:
                json_path = export_json(report)
                show_success(f"JSON report saved: {json_path}")

            except OSError as error:
                show_warning(f"JSON export failed: {error}")
                exit_code = 1

        if args.html:
            try:
                html_path = export_html(report)
                show_success(f"HTML report saved: {html_path}")

            except OSError as error:
                show_warning(f"HTML export failed: {error}")
                exit_code = 1


    if exit_code == 0:
        show_success("Scan completed successfully.")
    else:
        show_warning("Scan completed with export errors.")

    show_info("GitHub: WFA08 | LinkedIn: Fernando Arana")

    return exit_code

if __name__ == "__main__":
    raise SystemExit(main())