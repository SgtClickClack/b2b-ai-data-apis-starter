"""Official zero-dependency Python SDK for Irrigating Intelligence APIs."""

from .client import IrrigatingApiError, IrrigatingClient

__all__ = ["IrrigatingClient", "IrrigatingApiError"]
__version__ = "1.0.0"
