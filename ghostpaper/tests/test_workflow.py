import unittest
from datetime import datetime, timezone, timedelta

from app.security import generate_paper_hash, verify_paper_integrity
from app.trustees import create_trustee_keys, sign_approval, has_three_approvals
from app.authentication import hash_credential, verify_centre_credential
from app.release import can_release_paper
from app.offline import create_offline_payload, verify_offline_payload


class TestExaminationWorkflow(unittest.TestCase):

    def setUp(self):
        self.private_keys, self.public_keys = create_trustee_keys()
        self.paper_hash = generate_paper_hash(b"Sample examination paper")
        self.centre_id = "CENTRE01"
        self.release_time = (
            datetime.now(timezone.utc) - timedelta(hours=1)
        ).isoformat()

    def test_paper_integrity(self):
        self.assertTrue(
            verify_paper_integrity(
                b"Sample examination paper", self.paper_hash
            )
        )

    def test_three_trustee_approvals(self):
        approvals = [
            sign_approval(
                trustee,
                self.private_keys[trustee],
                self.paper_hash,
                self.centre_id,
                self.release_time
            )
            for trustee in ["T1", "T2", "T3"]
        ]

        self.assertTrue(
            has_three_approvals(
                approvals,
                self.public_keys,
                self.paper_hash,
                self.centre_id,
                self.release_time
            )
        )

    def test_centre_authentication(self):
        stored = {
            self.centre_id: hash_credential("correct123")
        }

        self.assertTrue(
            verify_centre_credential(
                self.centre_id, "correct123", stored
            )
        )

        self.assertFalse(
            verify_centre_credential(
                self.centre_id, "wrong123", stored
            )
        )

    def test_scheduled_release(self):
        self.assertTrue(
            can_release_paper(self.release_time, True, 3)
        )

    def test_unauthorized_centre_blocked(self):
        self.assertFalse(
            can_release_paper(self.release_time, False, 3)
        )

    def test_offline_payload(self):
        payload = create_offline_payload(
            self.centre_id,
            self.paper_hash,
            self.release_time
        )

        self.assertLessEqual(len(payload), 200)
        self.assertTrue(verify_offline_payload(payload))


if __name__ == "__main__":
    unittest.main()vvv``