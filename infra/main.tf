# EVIDENCE IAC-1: S3 bucket without encryption, versioning or public access block.
resource "aws_s3_bucket" "reports" {
  bucket = "ts-evidence-reports"
}

# EVIDENCE IAC-2: security group open to the world on SSH.
resource "aws_security_group" "ssh" {
  name = "ts-evidence-ssh"
  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
}
