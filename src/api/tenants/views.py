from django_tenants.utils import schema_context
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status
from .models import Client, Domain
from accounts.models import User, BrandingDetails
from django.db import transaction
from startdate import settings
from django.utils.timezone import now
from datetime import timedelta
from candidate.aws import upload_to_aws

class CreateTenantView(APIView):
    def post(self, request):
            try:
                with transaction.atomic():
                    data = request.data
                    subdomain = data["subdomain"].strip().lower()
                    if Client.objects.filter(schema_name=subdomain).exists():
                        return Response({"message": "Subdomain already exists!"}, status=status.HTTP_400_BAD_REQUEST)

                    if not (2 <= len(data["subdomain"]) <= 25):
                        return Response({"message": "Subdomain length must be greater than 1 and less than 16 characters."}, status=status.HTTP_400_BAD_REQUEST)

                    if '_' in subdomain:
                        return Response({"message": "Subdomain cannot contain '_'!"}, status=status.HTTP_400_BAD_REQUEST)
                    
                    if '-' in subdomain:
                        subdomain = subdomain.replace('-','_')

                    logo = request.FILES.get('logo')
                    allowed_extensions = ['jpg', 'jpeg', 'png']
                    file_extension = logo.name.split('.')[-1].lower()
                    if file_extension not in allowed_extensions:
                        return Response({"Error": "Invalid file extension. Must be a 'jpg' or 'jpeg' or 'png' "},status=status.HTTP_406_NOT_ACCEPTABLE)

                    tenant = Client(
                        schema_name=subdomain,
                        name=data["business_name"],
                        on_trial='True',
                        paid_until=now()+timedelta(days=15),
                    )
                    tenant.save()

                    domain = Domain(
                        domain=subdomain,  #need to update to settings.STARTDATE_DOMAIN
                        tenant=tenant,
                        is_primary=True
                    )
                    domain.save()

                    file = f"agency-logos/{subdomain}/" + logo.name
                    try:
                        res = upload_to_aws(request.FILES.get('logo'),settings.AWS_PROFILE_PICTURE_STORAGE_BUCKET_NAME, file)
                        if res['ResponseMetadata']['HTTPStatusCode'] == 200:
                            logo_url = f'https://{settings.AWS_PROFILE_PICTURE_STORAGE_BUCKET_NAME}.s3.us-west-1.amazonaws.com/{file}'

                    except Exception as e:
                        return Response({"message": f"Unexpected error while uploading logo to aws : {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


                    colors = {
                        "primary": data['primary_color'],
                        "secondary": data['secondary_color'],
                        "gradient": data['gradient'] or data['primary_color'],
                        "button": data['button_color'] or data['primary_color'],
                    }

                    with schema_context(tenant.schema_name):
                        BrandingDetails.objects.create(
                            logo=logo_url,
                            colors=colors,
                            subai_full_service_required=data['subai_full_service_required'],
                            ats_required=data['ats_required'],
                            business_name=data['business_name'],
                            on_free_trial='True',
                            subscription_end_date=now()+timedelta(days=15),
                        )
                        User.objects.create(
                            first_name=data['first_name'],
                            last_name=data['last_name'],
                            email=data['email'],
                            role='admin',
                            phone=data['phone_number'],
                        )
                    return Response({"message": "Tenant created successfully!"}, status=status.HTTP_201_CREATED)
            except Exception as e:
                 return Response({"message": f"Unexpected error during tenant creation {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)