from django.test import TestCase, Client
from django.urls import reverse


class LetterPageTests(TestCase):
    def test_index_loads(self):
        client = Client()
        response = client.get(reverse('letter:index'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'A Letter for You')
