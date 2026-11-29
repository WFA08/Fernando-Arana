from rich.console import Console
from rich.panel import Panel
from rich.table import Table
from rich.text import Text


console = Console()


def show_banner(version):
    banner = Text()

    banner.append(
        r"""
 ____  _____ _   _ _____ ___ _   _ _____ _
/ ___|| ____| \ | |_   _|_ _| \ | | ____| |
\___ \|  _| |  \| | | |  | ||  \| |  _| | |
 ___) | |___| |\  | | |  | || |\  | |___| |___
|____/|_____|_| \_| |_| |___|_| \_|_____|_____|
""",
        style="bold red"
    )
    banner.append(
        "Offensive Network Reconnaissance Framework\n",
        style="bold white"
    )
    banner.append(f"Version: {version}\n", style="cyan")
    banner.append(
        "Developed by Fernando Arana | WFA08",
        style="dim"
    )

    console.print(
        Panel(
            banner,
            border_style="red",
            expand=False
        )
    )


def show_results(results):
    table = Table(
        title="SENTINEL - Scan Results",
        header_style="bold red",
        border_style="white"
    )

    table.add_column("PORT", style="cyan")
    table.add_column("PROTOCOL")
    table.add_column("STATUS")
    table.add_column("SERVICE HINT", style="blue")

    for result in results:
        status = result["status"]

        if status == "OPEN":
            status_style = "bold green"
        elif status == "CLOSED":
            status_style = "bold red"
        else:
            status_style = "bold yellow"

        table.add_row(
            str(result["port"]),
            result["protocol"],
            Text(status, style=status_style),
            result["service"]
        )

    console.print(table)



def show_summary(results, elapsed_time):
    total = len(results)
    
    open_ports = sum(
        1 for result in results
        if result["status"] == "OPEN"
    )

    closed_ports = sum(
        1 for result in results
        if result["status"] == "CLOSED"
    )

    unknown_ports = total - open_ports - closed_ports

    summary = Text()

    summary.append(f"Total ports: {total}\n", style="white")
    summary.append(f"Open ports: {open_ports}\n", style="bold green")
    summary.append(f"Closed ports: {closed_ports}\n", style="bold red")
    summary.append(f"Unknown ports: {unknown_ports}\n", style="yellow")
    summary.append(
        f"Scan duration: {elapsed_time:.4f} seconds",
        style="cyan"
    )

    console.print(
        Panel(
            summary,
            title="SCAN SUMMARY",
            border_style="cyan",
            expand=False
        )
    )

def show_info(message):
    console.print(f"[INFO] {message}", style="cyan", markup=False)


def show_success(message):
    console.print(f"[SUCCESS] {message}", style="green", markup=False)


def show_warning(message):
    console.print(f"[WARNING] {message}", style="yellow", markup=False)