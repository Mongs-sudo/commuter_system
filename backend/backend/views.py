from django.http import JsonResponse

def home(request):
    return JsonResponse({
        "message": "Intelligent Commuter Prediction and Carpooling API is running"
    })