import ipaddress


def validate_target(target):
    try:
        ipaddress.IPv4Address(target)
        return True
    except ValueError:
        return False



def validate_port(port):
    if type(port) is int:
        return 1 <= port <= 65535

    return False
