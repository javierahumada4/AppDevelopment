from django.shortcuts import render
from rest_framework import generics, status
from .models import Category, Auction 
from .serializers import CategoryListCreateSerializer, CategoryDetailSerializer, AuctionListCreateSerializer, AuctionDetailSerializer 
from django.db.models import Q 
from rest_framework.exceptions import ValidationError 

class CategoryListCreate(generics.ListCreateAPIView): 
    queryset = Category.objects.all() 
    serializer_class = CategoryListCreateSerializer
    
class CategoryRetrieveUpdateDestroy(generics.RetrieveUpdateDestroyAPIView): 
    queryset = Category.objects.all() 
    serializer_class = CategoryDetailSerializer 
    
class AuctionListCreate(generics.ListCreateAPIView): 
    queryset = Auction.objects.all() 
    serializer_class = AuctionListCreateSerializer 
    
    def get_queryset(self): 
        queryset = Auction.objects.all() 
        params = self.request.query_params 
        search = params.get('search')
        category_id = params.get('category')
        min_price = params.get('min_price')
        max_price = params.get('max_price')
        
        if search and len(search) < 3: 
            raise ValidationError( 
                {"search": "Search query must be at least 3 characters long."}, 
                code=status.HTTP_400_BAD_REQUEST 
            )

        if search: 
            queryset = queryset.filter(Q(title__icontains=search) |
                                       Q(description__icontains=search)) 
            
        if category_id:
            if not Category.objects.filter(id=category_id).exists():
                raise ValidationError(
                    {"category": "Selected category does not exist."},
                    code=status.HTTP_400_BAD_REQUEST
                )
            queryset = queryset.filter(category_id=category_id)

        if min_price:
            if not min_price.isdigit() or int(min_price) <= 0:
                raise ValidationError(
                    {"min_price": "Minimum price must be a natural number greater than 0."},
                    code=status.HTTP_400_BAD_REQUEST
                )
            queryset = queryset.filter(price__gte=int(min_price))

        if max_price:
            if not max_price.isdigit() or int(max_price) <= 0:
                raise ValidationError(
                    {"max_price": "Maximum price must be a natural number greater than 0."},
                    code=status.HTTP_400_BAD_REQUEST
                )
            if min_price and int(max_price) <= int(min_price):
                raise ValidationError(
                    {"price_range": "Maximum price must be greater than minimum price."},
                    code=status.HTTP_400_BAD_REQUEST
                )
            queryset = queryset.filter(price__lte=int(max_price))
            
        return queryset
    
class AuctionRetrieveUpdateDestroy(generics.RetrieveUpdateDestroyAPIView): 
    queryset = Auction.objects.all() 
    serializer_class = AuctionDetailSerializer