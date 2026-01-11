# Import all the models, so that Base has them before being
# imported by Alembic
from app.models.base import Base  # noqa
from app.models.user import User  # noqa
from app.models.job import Job  # noqa
from app.models.audit import AuditLog  # noqa
from app.models.auth import ApiKey  # noqa
from app.models.notification import Notification  # noqa
from app.models.report import Report  # noqa
