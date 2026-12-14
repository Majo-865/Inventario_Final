from django.shortcuts import render

# Create your views here.
def inicio_sesion(request):
    return render(request, "init.html")

def basedatos(request):
    return render(request, "index.html")


