# Complete Zustand Integration

This project has been fully migrated from React Context to Zustand for both authentication and incident management.

## Files Structure

### Stores
- `stores/authStore.ts` - Authentication state management with API integration
- `stores/incidentStore.ts` - Incident management with API integration
- `utils/api.ts` - Centralized API configuration and utilities
- `types/api.ts` - TypeScript interfaces for API responses

### Hooks
- `hooks/useAuth.ts` - Authentication utility hooks
- `hooks/useIncidents.ts` - Incident management utility hooks

### Contexts (Backward Compatibility)
- `contexts/AuthContext.tsx` - Wrapper for backward compatibility
- `contexts/IncidentContext.tsx` - Wrapper for backward compatibility

## Usage Patterns

### Authentication

#### Option 1: Granular Zustand Hooks (Recommended)
```tsx
import { useUser, useAuthActions, useAuthLoading } from '@/hooks/useAuth';

function MyComponent() {
  const user = useUser();
  const { login, logout } = useAuthActions();
  const loading = useAuthLoading();
  
  // Only re-renders when specific state changes
}
```

#### Option 2: Direct Store Access
```tsx
import { useAuthStore } from '@/stores/authStore';

function MyComponent() {
  const user = useAuthStore((state) => state.user);
  const login = useAuthStore((state) => state.login);
}
```

#### Option 3: Backward Compatible (existing code)
```tsx
import { useAuth } from '@/contexts/AuthContext';

function MyComponent() {
  const { user, login, logout, loading } = useAuth();
  // Works exactly as before
}
```

### Incident Management

#### Option 1: Granular Hooks (Recommended)
```tsx
import { 
  useIncidents, 
  useUserIncidents, 
  useIncidentActions, 
  useIncidentLoading 
} from '@/hooks/useIncidents';

function MyComponent() {
  const incidents = useIncidents(); // All incidents
  const userIncidents = useUserIncidents(); // Current user's incidents
  const { addIncident, updateIncidentStatus } = useIncidentActions();
  const loading = useIncidentLoading();
}
```

#### Option 2: Combined Hook
```tsx
import { useIncidentContext } from '@/hooks/useIncidents';

function MyComponent() {
  const { 
    incidents, 
    userIncidents, 
    addIncident, 
    loading 
  } = useIncidentContext();
}
```

#### Option 3: Backward Compatible
```tsx
import { useIncidents } from '@/contexts/IncidentContext';

function MyComponent() {
  const { incidents, userIncidents, addIncident, loading } = useIncidents();
  // Works exactly as before
}
```

## API Integration

### Base URL
```
https://campussecuritybackend.onrender.com/api/v1
```

### Authentication Endpoints
- `POST /auth/login` - User login
- `POST /auth/register` - User registration  
- `POST /auth/logout` - User logout

### Incident Endpoints
- `GET /incidents` - Get all incidents
- `POST /incidents` - Create new incident
- `PUT /incidents/:id` - Update incident
- `DELETE /incidents/:id` - Delete incident

## Migration Benefits

### Performance Improvements
- ✅ **Selective Re-renders**: Components only update when their specific state changes
- ✅ **Smaller Bundle**: Less overhead than React Context
- ✅ **Better Devtools**: Enhanced debugging experience

### Developer Experience
- ✅ **TypeScript First**: Excellent type inference and safety
- ✅ **API Integration**: Real backend connectivity
- ✅ **Automatic Persistence**: Built-in AsyncStorage integration
- ✅ **Error Handling**: Proper server error propagation

### Architecture Benefits
- ✅ **Centralized State**: All state in dedicated stores
- ✅ **Clean Separation**: Business logic separate from UI
- ✅ **Reusability**: Hooks can be used across components
- ✅ **Testability**: Easier to test isolated state logic

## Pages Updated

### Authentication Pages
- ✅ `app/auth/login.tsx` - Uses Zustand directly
- ✅ `app/auth/register.tsx` - Uses Zustand directly  
- ✅ `app/index.tsx` - Uses granular hooks

### Reporter Pages  
- ✅ `app/(reporter)/profile.tsx` - Uses auth hooks
- ✅ `app/(reporter)/report.tsx` - Uses incident actions
- ✅ `app/(reporter)/history.tsx` - Uses user incidents hook

### Admin Pages
- ✅ `app/(admin)/profile.tsx` - Uses auth hooks
- ✅ `app/(admin)/dashboard.tsx` - Uses incident hooks
- ✅ `app/(admin)/analytics.tsx` - Uses incident hooks

## Error Handling

All API calls now include proper error handling:
- Network errors are caught and displayed
- Server validation errors show specific messages
- Loading states are managed automatically
- Failed operations don't crash the app

## State Persistence

Both stores automatically persist important data:
- **Auth Store**: User data survives app restarts
- **Incident Store**: Incident data cached locally
- **Selective Persistence**: Only relevant data is saved (no loading states)

## Next Steps

1. **Remove Context Providers**: Once confident, remove `AuthProvider` and `IncidentProvider` from `_layout.tsx`
2. **Direct Zustand Usage**: Gradually migrate components to use Zustand hooks directly
3. **Add More Stores**: Create stores for other features like notifications, settings, etc.
4. **Optimize Performance**: Use more granular selectors where needed

## Performance Tips

```tsx
// ❌ Bad - Component re-renders on any auth state change
const authState = useAuthStore();

// ✅ Good - Only re-renders when user changes
const user = useAuthStore((state) => state.user);

// ✅ Better - Use dedicated hooks
const user = useUser();
```

Your app now has a modern, performant state management system that scales well and provides excellent developer experience! 🚀
