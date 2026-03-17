# Friends Photo Vault

## Current State
New project. No existing application files.

## Requested Changes (Diff)

### Add
- Private photo sharing app where only approved users can upload/view photos
- User registration flow: new users sign up and wait for admin approval
- Admin dashboard: view pending approval requests, approve or reject users
- Photo gallery: approved users can upload photos and view all shared photos
- Role-based access: admin (owner) vs approved member

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Backend (Motoko):
   - Use authorization component for role-based access (admin/member roles)
   - Use user-approval component for registration approval workflow
   - Use blob-storage component for photo uploads
   - Expose APIs: getPhotos, uploadPhoto (approved users only), getPendingUsers, approveUser, rejectUser

2. Frontend:
   - Landing/login page for unauthenticated users
   - Registration page: user submits request to join
   - Pending approval page: shown after registration until approved
   - Photo gallery page: grid of all uploaded photos (approved users only)
   - Upload photo page/modal: drag-and-drop or file picker
   - Admin dashboard: list of pending users with approve/reject actions
   - Navigation with role-aware menu items
