import unittest

from core.validator import validate_target, validate_port

class TestValidator(unittest.TestCase):

    def test_valid_ipv4(self):
        self.assertTrue(validate_target("127.0.0.1"))

    def test_invalid_ipv4(self):
        self.assertFalse(validate_target("999.999.999.999"))

    def test_invalid_hostname(self):
        self.assertFalse(validate_target("localhost"))

    def test_ipv6_address(self):
        self.assertFalse(validate_target("::1"))

    def test_empty_target(self):
        self.assertFalse(validate_target(""))

    def test_valid_port(self):
        self.assertTrue(validate_port(80))

    def test_minimum_port(self):
        self.assertTrue(validate_port(1))

    def test_maximum_port(self):
        self.assertTrue(validate_port(65535))

    def test_zero_port(self):
        self.assertFalse(validate_port(0))

    def test_negative_port(self):
        self.assertFalse(validate_port(-1))

    def test_port_above_limit(self):
        self.assertFalse(validate_port(65536))

    def test_string_port(self):
        self.assertFalse(validate_port("80"))

    def test_float_port(self):
        self.assertFalse(validate_port(80.5))

    def test_boolean_port(self):
        self.assertFalse(validate_port(True))

if __name__ == "__main__":
    unittest.main()