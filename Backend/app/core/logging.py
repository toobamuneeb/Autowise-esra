
import logging, sys, uuid, time
import structlog
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.requests import Request
from starlette.responses import Response

logging.basicConfig(stream=sys.stdout, level=logging.INFO, format="%(message)s")
structlog.configure(
    processors=[
        structlog.contextvars.merge_contextvars,
        structlog.processors.add_log_level,
        structlog.processors.TimeStamper(fmt="iso"),
        structlog.processors.JSONRenderer(),
    ],
    logger_factory=structlog.stdlib.LoggerFactory(),
)

log = structlog.get_logger()

class RequestIDMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        req_id = str(uuid.uuid4())
        structlog.contextvars.bind_contextvars(request_id=req_id, path=request.url.path, method=request.method)
        start = time.time()
        resp: Response = await call_next(request)
        resp.headers["X-Request-ID"] = req_id
        structlog.contextvars.bind_contextvars(duration_ms=int((time.time()-start)*1000), status_code=resp.status_code)
        log.info("request_completed")
        structlog.contextvars.clear_contextvars()
        return resp
