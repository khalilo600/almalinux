from django.urls import path
from . import views

urlpatterns = [
    path('security/', views.security_overview, name='security_overview'),
    path('security/create-user/', views.create_user_example, name='create_user_example'),
    path('security/login/', views.login_example, name='login_example'),
    path('security/protected-data/', views.protected_data, name='protected_data'),
    path('security/xss-example/', views.xss_example, name='xss_example'),
]
