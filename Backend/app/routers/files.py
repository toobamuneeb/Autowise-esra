
from fastapi import APIRouter
import boto3, os

router = APIRouter()

@router.get("/presign")
def presign_upload(filename: str, content_type: str = "application/octet-stream"):
    s3 = boto3.client("s3",
        aws_access_key_id=os.getenv("AWS_ACCESS_KEY_ID", "test"),
        aws_secret_access_key=os.getenv("AWS_SECRET_ACCESS_KEY", "test"),
        region_name=os.getenv("AWS_REGION", "us-east-1"))
    bucket = os.getenv("S3_BUCKET", "swifft-dev")
    key = f"uploads/{filename}"
    url = s3.generate_presigned_url("put_object", Params={"Bucket": bucket, "Key": key, "ContentType": content_type}, ExpiresIn=900)
    public_url = f"https://{bucket}.s3.amazonaws.com/{key}"
    return {"upload_url": url, "public_url": public_url, "key": key}
