from django.shortcuts import render


def index(request):
    """Render the single-page letter experience."""
    return render(request, 'letter/index.html')
