import { useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'
import * as authApi from '../api/auth'
import { api } from '../api/client'
import { NAV_STATE, ROLES } from '../utils/constants'

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('vidya_user')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })
  const [hasAssessment, setHasAssessment] = useState(() => {
    return localStorage.getItem('vidya_has_assessment') === 'true'
  })
  const [initializing, setInitializing] = useState(true)

  const applySession = (data) => {
    setUser(data.user)
    setHasAssessment(Boolean(data.has_assessment))
    if (data.user) {
      localStorage.setItem('vidya_user', JSON.stringify(data.user))
    } else {
      localStorage.removeItem('vidya_user')
    }
    localStorage.setItem('vidya_has_assessment', String(Boolean(data.has_assessment)))
    return { user: data.user, hasAssessment: Boolean(data.has_assessment) }
  }

  // Cek token saat refresh browser untuk memulihkan sesi asli dari backend
  useEffect(() => {
    const token = localStorage.getItem('vidya_token')
    if (!token) {
      setUser(null)
      setHasAssessment(false)
      setInitializing(false)
      return
    }

    api.get('/me')
      .then(({ data }) => {
        setUser(data)
        localStorage.setItem('vidya_user', JSON.stringify(data))
      })
      .catch(() => {
        // Jika token invalid/expired, bersihkan sesi
        localStorage.removeItem('vidya_token')
        localStorage.removeItem('vidya_user')
        localStorage.removeItem('vidya_has_assessment')
        setUser(null)
        setHasAssessment(false)
      })
      .finally(() => {
        setInitializing(false)
      })
  }, [])

  const login = async (credentials) => applySession(await authApi.login(credentials))
  const register = async (payload) => applySession(await authApi.register(payload))

  const completeOnboarding = async (payload) => {
    const data = await authApi.completeOnboarding(payload)
    setUser((current) => {
      const updated = { ...current, ...data.user }
      localStorage.setItem('vidya_user', JSON.stringify(updated))
      return updated
    })
  }

  const logout = async () => {
    try {
      await authApi.logout()
    } finally {
      localStorage.removeItem('vidya_token')
      localStorage.removeItem('vidya_user')
      localStorage.removeItem('vidya_has_assessment')
      setUser(null)
      setHasAssessment(false)
    }
  }

  const markAssessmentDone = () => {
    setHasAssessment(true)
    localStorage.setItem('vidya_has_assessment', 'true')
  }

  const updateUser = (patch) =>
    setUser((current) => {
      if (!current) return current
      const updated = { ...current, ...patch }
      localStorage.setItem('vidya_user', JSON.stringify(updated))
      return updated
    })

  // Mode DEV: Jangan hapus token jika ingin kembali ke akun asli
  const setMockState = (state) => {
    if (state === NAV_STATE.GUEST) {
      setUser(null)
      setHasAssessment(false)
      return
    }
    if (state === NAV_STATE.ADMIN) {
      setUser({
        id_user: 4,
        nama_lengkap: 'Administrator Vidya',
        nama_panggilan: 'Admin',
        email: 'admin@vidya.com',
        role: ROLES.ADMIN,
        foto_url: null,
        profil_lengkap: true,
      })
      setHasAssessment(false)
      return
    }
    setUser({
      id_user: 1,
      nama_lengkap: 'Orang Tua Vidya',
      nama_panggilan: 'Orang Tua',
      email: 'parent@vidya.com',
      role: ROLES.PARENT,
      foto_url: null,
      profil_lengkap: true,
    })
    setHasAssessment(state === NAV_STATE.ACTIVE_USER)
  }

  if (initializing) {
    return null
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        hasAssessment,
        login,
        register,
        completeOnboarding,
        logout,
        markAssessmentDone,
        updateUser,
        setMockState,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
