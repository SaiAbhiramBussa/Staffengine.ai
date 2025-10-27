from django_tenants.models import TenantMixin, DomainMixin
from django.db import models
import uuid

class Client(TenantMixin):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=100)
    paid_until = models.DateTimeField(null=True, blank=True)
    on_trial = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    auto_create_schema = True

class Domain(DomainMixin):
    pass
