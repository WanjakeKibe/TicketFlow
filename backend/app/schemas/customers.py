from __future__ import annotations

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator


class CreateCustomerRequest(BaseModel):
    model_config = ConfigDict(
        json_schema_extra={
            "examples": [
                {
                    "name": "Ada Lovelace",
                    "email": "ada@example.com",
                    "external_reference": "crm-123",
                }
            ]
        }
    )

    name: str = Field(min_length=1, max_length=200)
    email: EmailStr | None = None
    external_reference: str | None = Field(default=None, max_length=255)

    @field_validator("name")
    @classmethod
    def validate_name(cls, value: str) -> str:
        normalized = value.strip()
        if not normalized:
            raise ValueError("Customer name cannot be blank")
        return normalized

    @field_validator("external_reference")
    @classmethod
    def normalize_external_reference(cls, value: str | None) -> str | None:
        return value.strip() or None if value else None


class CustomerResponse(BaseModel):
    id: UUID
    company_id: UUID
    name: str
    email: str | None
    external_reference: str | None
    created_at: datetime


class CustomerListResponse(BaseModel):
    items: list[CustomerResponse]
    total: int = Field(ge=0)
