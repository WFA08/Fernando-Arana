
# SENTINEL — Technical Architecture

**Version:** 1.0.0  
**Developer:** Fernando Arana | WFA08  
**Category:** Offensive Security / Network Reconnaissance  
**Primary Language:** Python  
**Target Platform:** Linux  

---

## 1. System Overview

Sentinel is a modular network reconnaissance framework designed
for authorized penetration testing, network exposure analysis,
and controlled cybersecurity laboratories.

The framework integrates TCP Connect scanning, concurrent
network operations, optional ICMP host discovery, structured
data processing, and professional report generation.

Its architecture emphasizes maintainability, reliability,
separation of concerns, defensive programming, and automated
software testing.

## 2. Design Principles

The development of Sentinel follows several software
engineering principles:

- Separation of Concerns.
- Modular software architecture.
- Single Responsibility Principle.
- Reusable software components.
- Defensive programming.
- Structured data processing.
- Controlled exception handling.
- Automated software validation.

## 3. System Architecture

```mermaid
flowchart TD
    CLI[sentinel.py - CLI Controller]
    CLI --> Validator[Input Validation]
    Validator --> Discovery[Optional ICMP Discovery]
    Validator --> Scanner[TCP Scanner]
    Discovery --> Scanner
    Scanner --> Services[Service Mapping]
    Scanner --> Results[Structured Results]
    Services --> Results
    Results --> Interface[Terminal Interface]
    Results --> Exporter[Reporting Engine]
    Exporter --> JSON[JSON Report]
    Exporter --> HTML[HTML Report]
    CSS[CSS Template] --> HTML
```

The application controller coordinates all primary components
without embedding their internal implementation directly
into the command-line interface.

## 4. Component Responsibilities

| Component | Responsibility |
|-----------|----------------|
| sentinel.py | Application orchestration |
| core/scanner.py | TCP scanning and concurrent execution |
| core/validator.py | Input validation |
| core/services.py | Port-based service mapping |
| core/discovery.py | ICMP host discovery |
| utils/interface.py | Terminal presentation |
| utils/exporter.py | Report generation |
| templates/report.css | Visual report styling |
| tests/ | Automated software validation |
| docs/ | Technical documentation |

## 5. TCP Reconnaissance Engine

The reconnaissance engine uses Python's socket library
to establish TCP connections against selected ports.

The engine implements the TCP Connect scanning methodology
through the connect_ex() socket operation.

Each socket has a configured timeout of one second.

### Port Classification

| Status | Interpretation |
|--------|----------------|
| OPEN | TCP connection successfully established |
| CLOSED | TCP connection explicitly refused |
| UNKNOWN | Port state could not be conclusively determined |

The UNKNOWN classification does not imply that a port
is necessarily filtered.

The engine does not perform exploitation, vulnerability
detection, or application-layer fingerprinting.

## 6. Concurrency Architecture

Sentinel implements concurrent network scanning using
ThreadPoolExecutor from the concurrent.futures module.

The execution model uses a maximum of four worker threads.

```mermaid
flowchart TD
    A[Requested Ports] --> B[ThreadPoolExecutor]
    B --> C[Worker 1]
    B --> D[Worker 2]
    B --> E[Worker 3]
    B --> F[Worker 4]
    C --> G[Result Collection]
    D --> G
    E --> G
    F --> G
    G --> H[Ordered Results]
```

Each submitted task processes an individual port.

Results are collected in the original requested port order,
providing predictable output for subsequent analysis
and report generation.

## 7. Input Validation

The validation layer verifies target IPv4 addresses
and TCP port numbers before network execution.

Validation controls include:

- IPv4 address format.
- Integer port type.
- Minimum port value: 1.
- Maximum port value: 65535.
- Rejection of invalid addresses.
- Rejection of unsupported IPv6 addresses.
- Rejection of invalid port types.

Invalid command-line arguments terminate execution
with exit code 2.

## 8. ICMP Host Discovery

Host discovery is implemented through Python's
subprocess module and the Linux ping utility.

The implementation uses controlled command arguments
without shell execution.

Possible discovery states include:

- REACHABLE
- NO ICMP REPLY
- DISCOVERY ERROR
- TIMEOUT
- DISCOVERY UNAVAILABLE
- INVALID TARGET

Failure to receive an ICMP response does not necessarily
indicate that a target is offline.

TCP scanning continues independently of the optional
ICMP discovery result.

## 9. Service Mapping

The service mapping module associates TCP port numbers
with predefined service names.

Examples:

| Port | Service Hint |
|------|--------------|
| 22 | SSH |
| 80 | HTTP |
| 443 | HTTPS |
| 3306 | MYSQL |
| 8000 | HTTP-ALT |
| 8080 | HTTP-PROXY |

These associations represent conventional port mappings
rather than verified application-layer identification.

## 10. Internal Data Model

Each TCP scan operation produces a structured dictionary.

```json
{
    "port": 8000,
    "protocol": "TCP",
    "status": "OPEN",
    "service": "HTTP-ALT"
}
```

The collection of port results constitutes the primary
data structure shared between the presentation
and reporting components.

## 11. Presentation Layer

The command-line presentation layer uses Rich
to provide structured and readable terminal output.

Its responsibilities include:

- ASCII framework banner.
- Informational messages.
- Success and warning messages.
- Animated execution indicator.
- Structured result tables.
- Color-coded port classifications.
- Statistical summaries.
- TCP scan duration visualization.

The presentation layer is separated from the network
reconnaissance implementation.

## 12. Reporting Architecture

The reporting engine transforms structured reconnaissance
results into persistent assessment documents.

```mermaid
flowchart TD
    A[Scan Results] --> B[build_report]
    B --> C[Structured Report]
    C --> D[export_json]
    C --> E[export_html]
    E --> F[build_html_report]
    F --> G[build_html_rows]
    F --> H[Embedded CSS]
    D --> I[JSON File]
    E --> J[HTML File]
```

### 12.1 JSON Reports

JSON reports provide structured machine-readable data
for automation and external processing.

Stored information includes:

- Framework name.
- Framework version.
- Developer identification.
- UTC timestamp.
- Target IPv4 address.
- Scan methodology.
- TCP execution duration.
- Total scanned ports.
- Detailed port results.

### 12.2 HTML Reports

HTML reports provide standalone visual documentation
of reconnaissance results.

The reporting interface includes:

- Dark-themed visual identity.
- Assessment metadata.
- Statistical dashboard.
- Dynamic port distribution.
- Color-coded port states.
- Detailed result tables.
- Responsive statistical layouts.
- Embedded CSS.

The generated documents do not require external
JavaScript libraries or web servers.

## 13. File System Management

The reporting engine uses pathlib for file
and directory management.

Generated reports are stored in the reports directory
relative to the current working directory.

UTC timestamps with microsecond precision are used
to generate distinct report filenames.

The CSS template is located relative to the source
module, allowing HTML generation independently
of the current working directory.

## 14. Security Design

Sentinel incorporates defensive programming controls
to reduce common implementation risks.

| Control | Objective |
|---------|-----------|
| Input validation | Reject malformed inputs |
| Port range validation | Restrict invalid port numbers |
| Controlled subprocess arguments | Avoid shell interpretation |
| Socket timeouts | Limit connection waiting periods |
| Context-managed sockets | Ensure resource cleanup |
| HTML escaping | Prevent dynamic text from becoming HTML markup |
| Exception handling | Manage report generation failures |

These measures improve reliability and reduce specific
implementation risks.

They do not constitute a comprehensive security audit
or formal security certification.

## 15. Exception Handling

Operating system exceptions during report generation
are handled independently for each output format.

A failed JSON or HTML export does not prevent the
application from attempting the other requested format.

### Exit Codes

| Code | Description |
|------|-------------|
| 0 | Successful execution |
| 1 | Report export failure |
| 2 | Invalid command-line arguments |

These exit codes support integration with shell scripts
and external automation workflows.

## 16. Quality Assurance

Sentinel includes 42 automated tests implemented
using Python's unittest framework.

| Module | Tests | Local Validation |
|--------|-------|------------------|
| Validator | 14 | Passed |
| Service Mapping | 7 | Passed |
| TCP Scanner | 5 | Passed |
| ICMP Discovery | 6 | Passed |
| Reporting Engine | 10 | Passed |
| Total | 42 | Passed |

The testing methodology includes:

- Unit testing.
- Boundary value analysis.
- Invalid input testing.
- Mocked network connections.
- Simulated subprocess responses.
- Exception simulation.
- Structured data validation.
- Temporary file management.
- HTML output escaping verification.

Execute the test suite using:

```bash
python3 -m unittest discover -s tests -v
```

Manual integration tests were also performed against
the local loopback interface.

All 42 defined automated tests passed during local
development validation.

A passing test suite does not imply complete
source code coverage.

## 17. Current Limitations

Sentinel v1.0.0 operates within the following scope:

- IPv4 targets only.
- Single-target reconnaissance.
- TCP Connect scanning.
- Maximum of four concurrent workers.
- Linux-oriented ICMP discovery.
- Static port-based service mapping.
- No verified service fingerprinting.
- No UDP scanning.
- No vulnerability detection engine.
- No exploitation capabilities.

## 18. Future Development

Potential improvements for subsequent versions include:

- Configurable worker threads.
- Configurable network timeouts.
- IPv6 support.
- UDP reconnaissance.
- Application-layer service identification.
- Banner analysis.
- Extended reporting capabilities.
- Continuous integration.
- Automated code coverage measurement.

These features are outside the scope of version 1.0.0.

## 19. Responsible Use

Sentinel is intended for authorized security assessments,
educational environments, controlled laboratories,
and legitimate network reconnaissance.

Operators are responsible for obtaining explicit
authorization before assessing third-party systems.

---

## Author

**Fernando Arana | WFA08**

Cybersecurity Engineering Student

Technical focus:

- Offensive Security
- Network Reconnaissance
- Penetration Testing
- Red Team Operations
- Python Security Automation
- Security Software Engineering

GitHub: https://github.com/WFA08

---

SENTINEL — Offensive Network Reconnaissance Framework  
Technical Architecture Documentation | Version 1.0.0
