import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';

// Loading fallback
const LoadingFallback = () => (
  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
    <CircularProgress sx={{ color: '#B86B60' }} />
  </Box>
);

// Public Customer Pages (Lazy loaded for optimal performance as per PRD Section 66)
const HomePage = lazy(() => import('../features/home/pages/HomePage').then(m => ({ default: m.HomePage })));
const ProductsPage = lazy(() => import('../features/products/pages/ProductsPage').then(m => ({ default: m.ProductsPage })));
const ProductDetailsPage = lazy(() => import('../features/products/pages/ProductDetailsPage').then(m => ({ default: m.ProductDetailsPage })));
const CategoriesPage = lazy(() => import('../features/categories/pages/CategoriesPage').then(m => ({ default: m.CategoriesPage })));
const CategoryDetailsPage = lazy(() => import('../features/categories/pages/CategoryDetailsPage').then(m => ({ default: m.CategoryDetailsPage })));
const BrandsPage = lazy(() => import('../features/brands/pages/BrandsPage').then(m => ({ default: m.BrandsPage })));
const BrandDetailsPage = lazy(() => import('../features/brands/pages/BrandDetailsPage').then(m => ({ default: m.BrandDetailsPage })));
const CollectionsPage = lazy(() => import('../features/collections/pages/CollectionsPage').then(m => ({ default: m.CollectionsPage })));
const CollectionDetailsPage = lazy(() => import('../features/collections/pages/CollectionDetailsPage').then(m => ({ default: m.CollectionDetailsPage })));
const AboutPage = lazy(() => import('../features/about/pages/AboutPage').then(m => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('../features/contact/pages/ContactPage').then(m => ({ default: m.ContactPage })));

// Admin Pages (Statically imported to ensure instantaneous navigation without layout unmount or reload)
import { LoginPage } from '../admin/auth/pages/LoginPage';
import { AdminLayout } from '../admin/layout/AdminLayout';
import { DashboardPage } from '../admin/dashboard/pages/DashboardPage';
import { ProductListPage } from '../admin/products/pages/ProductListPage';
import { ProductFormPage } from '../admin/products/pages/ProductFormPage';
import { AdminCategoriesPage } from '../admin/categories/pages/AdminCategoriesPage';
import { AdminBrandsPage } from '../admin/brands/pages/AdminBrandsPage';
import { AdminCollectionsPage } from '../admin/collections/pages/AdminCollectionsPage';
import { AdminBannersPage } from '../admin/banners/pages/AdminBannersPage';
import { AdminEnquiriesPage } from '../admin/enquiries/pages/AdminEnquiriesPage';

export const AppRoutes = () => {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        {/* Customer Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:slug" element={<ProductDetailsPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/categories/:slug" element={<CategoryDetailsPage />} />
        <Route path="/brands" element={<BrandsPage />} />
        <Route path="/brands/:slug" element={<BrandDetailsPage />} />
        <Route path="/collections" element={<CollectionsPage />} />
        <Route path="/collections/:slug" element={<CollectionDetailsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Admin Authentication */}
        <Route path="/admin/login" element={<LoginPage />} />

        {/* Admin Dashboard Protected Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="products" element={<ProductListPage />} />
          <Route path="products/create" element={<ProductFormPage />} />
          <Route path="products/edit/:id" element={<ProductFormPage />} />
          <Route path="categories" element={<AdminCategoriesPage />} />
          <Route path="brands" element={<AdminBrandsPage />} />
          <Route path="collections" element={<AdminCollectionsPage />} />
          <Route path="banners" element={<AdminBannersPage />} />
          <Route path="enquiries" element={<AdminEnquiriesPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
};
