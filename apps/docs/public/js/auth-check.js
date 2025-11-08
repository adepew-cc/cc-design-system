import { supabase } from './supabase-client.js'

// Pages that require authentication
const protectedPaths = [
  '/resources/designers',
  '/resources/developers'
]

async function checkAuth() {
  const currentPath = window.location.pathname

  // Check if current page is protected
  const isProtected = protectedPaths.some(path =>
    currentPath.startsWith(path)
  )

  if (!isProtected) return

  // Get current user
  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) {
    // Save intended destination and redirect to login
    sessionStorage.setItem('redirectAfterLogin', currentPath)
    window.location.href = '/login'
    return
  }

  // Optional: Check user role (requires user_roles table in Supabase)
  try {
    const { data: roles } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)

    const userRoles = roles?.map(r => r.role) || []

    // Check role-based access
    if (currentPath.startsWith('/resources/designers') && !userRoles.includes('designer') && !userRoles.includes('admin')) {
      window.location.href = '/403'
    }

    if (currentPath.startsWith('/resources/developers') && !userRoles.includes('developer') && !userRoles.includes('admin')) {
      window.location.href = '/403'
    }
  } catch (err) {
    console.warn('Role check failed:', err)
    // If role table doesn't exist yet, allow access for authenticated users
  }
}

// Run on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', checkAuth)
} else {
  checkAuth()
}
