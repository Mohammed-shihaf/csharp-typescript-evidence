# EVIDENCE IAC-1: S3 bucket without encryption, versioning or public access block.
resource "aws_s3_bucket" "reports" {
  bucket = "cs-evidence-reports"
}

# EVIDENCE IAC-2: security group open to the world on SSH.
resource "aws_security_group" "ssh" {
  name = "cs-evidence-ssh"
  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

# EVIDENCE IAC-3: publicly readable bucket.
resource "aws_s3_bucket_acl" "reports_public" {
  bucket = aws_s3_bucket.reports.id
  acl    = "public-read"
}

# EVIDENCE IAC-4: unencrypted EBS volume.
resource "aws_ebs_volume" "data" {
  availability_zone = "us-east-1a"
  size              = 10
  encrypted         = false
}

# EVIDENCE IAC-5: open firewall for all ports (CIS 5.2 style).
resource "aws_security_group_rule" "all_open" {
  type              = "ingress"
  from_port         = 0
  to_port           = 65535
  protocol          = "-1"
  cidr_blocks       = ["0.0.0.0/0"]
  security_group_id = aws_security_group.ssh.id
}
