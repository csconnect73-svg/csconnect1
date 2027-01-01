export type PortalRole = 'student' | 'admin'

export function setDemoSession(role: PortalRole) {
  sessionStorage.setItem('cs-connect-role', role)
}

export function clearDemoSession() {
  sessionStorage.removeItem('cs-connect-role')
}
