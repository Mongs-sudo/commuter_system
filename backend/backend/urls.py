from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import home

urlpatterns = [
    path('', home),

    path('admin/', admin.site.urls),
    path('api/users/', include('users.urls')),
    path('api/trips/', include('trips.urls')),
    path('api/matching/', include('matching.urls')),

    path('api/login/', TokenObtainPairView.as_view(), name='login'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='refresh'),
]