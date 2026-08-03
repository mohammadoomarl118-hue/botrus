import { useState, useEffect, useCallback } from 'react'
import './App.css'
import { loginAdmin, logoutAdmin } from "./utils/auth"
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'
import { db } from "./firebase";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";

const WHATSAPP_NUMBER = "970597706454"

// الألوان الحديثة والعصرية
const COLORS = {
  primary: '#6366f1',        // Indigo
  primaryDark: '#4f46e5',
  secondary: '#8b5cf6',       // Purple
  accent: '#06b6d4',          // Cyan
  success: '#10b981',
  danger: '#ef4444',
  warning: '#f59e0b',
  background: '#0f172a',      // Dark background
  surface: '#1e293b',         // Dark surface
  border: '#334155',
  text: '#f1f5f9',
  textSecondary: '#cbd5e1'
}

const GRADIENTS = {
  primary: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.secondary} 100%)`,
  accent: `linear-gradient(135deg, ${COLORS.accent} 0%, ${COLORS.primary} 100%)`,
  success: `linear-gradient(135deg, ${COLORS.success} 0%, ${COLORS.accent} 100%)`
}

function LoginPage({ onLogin, error, onError }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    setLoading(true)
    onError(false)

    try {
      const result = await loginAdmin(email, password)
      if (result) {
        onLogin()
      } else {
        onError(true)
      }
    } catch (error) {
      console.error("Login error:", error)
      onError(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: GRADIENTS.primary,
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute',
        width: '400px',
        height: '400px',
        background: 'rgba(139, 92, 246, 0.3)',
        borderRadius: '50%',
        top: '-100px',
        right: '-100px',
        filter: 'blur(80px)'
      }} />
      <div style={{
        position: 'absolute',
        width: '400px',
        height: '400px',
        background: 'rgba(6, 182, 212, 0.2)',
        borderRadius: '50%',
        bottom: '-100px',
        left: '-100px',
        filter: 'blur(80px)'
      }} />

      <div style={{
        background: COLORS.surface,
        padding: '48px',
        borderRadius: '20px',
        width: '90%',
        maxWidth: '420px',
        boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
        border: `1px solid ${COLORS.border}`,
        backdropFilter: 'blur(10px)',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{
            fontSize: '48px',
            marginBottom: '16px'
          }}>⚡</div>
          <h1 style={{
            fontSize: '28px',
            fontWeight: '700',
            color: COLORS.text,
            margin: '0 0 8px 0',
            letterSpacing: '-0.5px'
          }}>
            Admin Dashboard
          </h1>
          <p style={{
            fontSize: '14px',
            color: COLORS.textSecondary,
            margin: 0
          }}>
            Enter your credentials to continue
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{
              display: 'block',
              fontSize: '12px',
              fontWeight: '600',
              color: COLORS.textSecondary,
              marginBottom: '8px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>Email Address</label>
            <input
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: COLORS.background,
                border: `1.5px solid ${COLORS.border}`,
                borderRadius: '10px',
                color: COLORS.text,
                fontSize: '14px',
                boxSizing: 'border-box',
                transition: 'all 0.3s ease',
                outline: 'none'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = COLORS.primary
                e.target.style.background = COLORS.background
              }}
              onBlur={(e) => {
                e.target.style.borderColor = COLORS.border
              }}
            />
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: '12px',
              fontWeight: '600',
              color: COLORS.textSecondary,
              marginBottom: '8px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: COLORS.background,
                border: `1.5px solid ${COLORS.border}`,
                borderRadius: '10px',
                color: COLORS.text,
                fontSize: '14px',
                boxSizing: 'border-box',
                transition: 'all 0.3s ease',
                outline: 'none'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = COLORS.primary
              }}
              onBlur={(e) => {
                e.target.style.borderColor = COLORS.border
              }}
            />
          </div>
        </div>

        {error && (
          <div style={{
            marginTop: '16px',
            background: 'rgba(239, 68, 68, 0.1)',
            border: `1px solid rgba(239, 68, 68, 0.3)`,
            color: '#fca5a5',
            padding: '12px 16px',
            borderRadius: '10px',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span>⚠️</span>
            Invalid credentials
          </div>
        )}

        <button
          onClick={handleLogin}
          disabled={loading}
          style={{
            width: '100%',
            padding: '14px',
            marginTop: '24px',
            background: GRADIENTS.primary,
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontWeight: '700',
            fontSize: '16px',
            transition: 'all 0.3s ease',
            opacity: loading ? 0.7 : 1,
            transform: loading ? 'scale(1)' : 'scale(1)',
            boxShadow: '0 10px 25px rgba(99, 102, 241, 0.3)'
          }}
          onMouseEnter={(e) => !loading && (e.target.style.transform = 'translateY(-2px)', e.target.style.boxShadow = '0 15px 35px rgba(99, 102, 241, 0.4)')}
          onMouseLeave={(e) => !loading && (e.target.style.transform = 'translateY(0)', e.target.style.boxShadow = '0 10px 25px rgba(99, 102, 241, 0.3)')}
        >
          {loading ? (
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <span style={{ display: 'inline-block', animation: 'spin 1s linear infinite' }}>⚙️</span>
              Signing in...
            </span>
          ) : (
            'Sign In'
          )}
        </button>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [toastMessage, setToastMessage] = useState('')
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false)
  const [loading, setLoading] = useState(true)
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    category: '',
    description: ''
  })
  const [loginError, setLoginError] = useState(false)

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  // دالة عرض الرسائل المنبثقة
  const showToast = useCallback((message) => {
    setToastMessage(message)
    setTimeout(() => setToastMessage(''), 3000)
  }, [])

  const renderStars = (rating) => {
    return '⭐'.repeat(Math.round(rating)) + '☆'.repeat(5 - Math.round(rating))
  }

  // التحقق من حالة المسؤول
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user && user.email === "mohammadoomarl118@gmail.com") {
        setIsAdminLoggedIn(true)
      } else {
        setIsAdminLoggedIn(false)
      }
    })
    return () => unsubscribe()
  }, [])

  // تحميل المنتجات من Firestore
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const snapshot = await getDocs(collection(db, "products"))
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
        setProducts(data)
      } catch (err) {
        console.error("Error loading products:", err)
        showToast('❌ خطأ في تحميل المنتجات')
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [showToast])

  const handleLogin = () => {
    setIsAdminLoggedIn(true)
    setCurrentPage('admin')
    setLoginError(false)
    showToast('✅ تم تسجيل الدخول بنجاح')
  }

  const handleLogout = async () => {
    try {
      await logoutAdmin()
      setIsAdminLoggedIn(false)
      setCurrentPage('home')
      showToast('✅ تم تسجيل الخروج')
    } catch (error) {
      console.error("Logout error:", error)
      showToast('❌ خطأ في تسجيل الخروج')
    }
  }

  const sendOrderToWhatsApp = useCallback(() => {
    if (cart.length === 0) {
      showToast('⚠️ سلة التسوق فارغة')
      return
    }

    let message = "🛒 *طلب جديد من Pro Electronics*\n\n"
    cart.forEach((item, index) => {
      message += `${index + 1}. *${item.name}*\n`
      message += `   الكمية: ${item.quantity}\n`
      message += `   السعر: ${item.price} شيكل\n`
      message += `   المجموع الجزئي: ${item.price * item.quantity} شيكل\n\n`
    })
    message += `💰 *الإجمالي: ${total} شيكل*\n\n`
    message += `شكراً لطلبك! 🎉`

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(whatsappURL, "_blank")
  }, [cart, total, showToast])

  const addToCart = useCallback((product) => {
    try {
      const uniqueId = `${product.id}_${Math.random().toString(36).substr(2, 9)}`
      const newItem = {
        ...product,
        quantity: 1,
        cartItemId: uniqueId
      }
      setCart(prev => [...prev, newItem])
      showToast(`✅ تم إضافة ${product.name} إلى السلة`)
    } catch (error) {
      console.error("Error adding to cart:", error)
      showToast('❌ خطأ في إضافة المنتج')
    }
  }, [showToast])

  const removeFromCart = useCallback((cartItemId) => {
    try {
      setCart(prev => prev.filter(item => item.cartItemId !== cartItemId))
      showToast('✅ تم حذف المنتج من السلة')
    } catch (error) {
      console.error("Error removing from cart:", error)
      showToast('❌ خطأ في حذف المنتج')
    }
  }, [showToast])

  const updateQuantity = useCallback((cartItemId, qty) => {
    if (qty === 0) {
      removeFromCart(cartItemId)
      return
    }
    try {
      setCart(prev => prev.map(i => i.cartItemId === cartItemId ? { ...i, quantity: qty } : i))
    } catch (error) {
      console.error("Error updating quantity:", error)
      showToast('❌ خطأ في تحديث الكمية')
    }
  }, [removeFromCart, showToast])

  const handleAddProduct = async () => {
    if (!newProduct.name || !newProduct.price || !newProduct.category) {
      showToast('⚠️ يرجى ملء جميع الحقول المطلوبة')
      return
    }

    try {
      const docRef = await addDoc(collection(db, "products"), {
        name: newProduct.name,
        price: Number(newProduct.price),
        category: newProduct.category,
        description: newProduct.description,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        rating: 5,
        reviews: 0,
        createdAt: new Date().toISOString()
      })

      setProducts((prev) => [
        ...prev,
        {
          id: docRef.id,
          name: newProduct.name,
          price: Number(newProduct.price),
          category: newProduct.category,
          description: newProduct.description,
          image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
          rating: 5,
          reviews: 0,
          createdAt: new Date().toISOString()
        },
      ])

      setNewProduct({
        name: "",
        price: "",
        category: "",
        description: "",
      })

      showToast("✅ تم إضافة المنتج بنجاح")
    } catch (err) {
      console.error("Error adding product:", err)
      showToast('❌ خطأ في إضافة المنتج')
    }
  }

  const handleDeleteProduct = useCallback(async (productId) => {
    try {
      await deleteDoc(doc(db, "products", productId))
      setProducts(prev => prev.filter(p => p.id !== productId))
      showToast('✅ تم حذف المنتج')
    } catch (error) {
      console.error("Error deleting product:", error)
      showToast('❌ خطأ في حذف المنتج')
    }
  }, [showToast])

  if (loading && currentPage === 'home') {
    return (
      <div style={{
        minHeight: '100vh',
        background: COLORS.background,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        gap: '20px'
      }}>
        <div style={{ fontSize: '48px', animation: 'spin 2s linear infinite' }}>⚡</div>
        <p style={{ color: COLORS.textSecondary }}>جاري تحميل المنتجات...</p>
        <style>{`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    )
  }

  if (currentPage === 'login') {
    return <LoginPage onLogin={handleLogin} error={loginError} onError={setLoginError} />
  }

  return (
    <div style={{
      background: COLORS.background,
      minHeight: '100vh',
      color: COLORS.text,
      direction: 'rtl'
    }}>
      {/* Modern Header */}
      <header style={{
        background: GRADIENTS.primary,
        padding: '24px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: `1px solid ${COLORS.border}`,
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backdropFilter: 'blur(10px)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
      }}>
        <div>
          <h1 style={{
            fontSize: '28px',
            fontWeight: '800',
            margin: '0 0 4px 0',
            letterSpacing: '-1px'
          }}>⚡ Pro Electronics</h1>
          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)', margin: 0 }}>متجر التكنولوجيا المتميز</p>
        </div>

        <nav style={{ display: 'flex', gap: '12px' }}>
          {['home', 'cart', ...(isAdminLoggedIn ? ['admin'] : ['login'])].map(page => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              style={{
                padding: '10px 20px',
                background: currentPage === page ? 'rgba(255,255,255,0.2)' : 'transparent',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px',
                color: 'white',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                textTransform: 'capitalize'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.15)'
                e.target.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.target.style.background = currentPage === page ? 'rgba(255,255,255,0.2)' : 'transparent'
                e.target.style.transform = 'translateY(0)'
              }}
            >
              {page === 'home' && '🏠 الرئيسية'}
              {page === 'cart' && `🛒 السلة (${cart.length})`}
              {page === 'admin' && '🎛️ الإدارة'}
              {page === 'login' && '🔐 دخول'}
            </button>
          ))}
          {isAdminLoggedIn && (
            <button
              onClick={handleLogout}
              style={{
                padding: '10px 20px',
                background: COLORS.danger,
                border: 'none',
                borderRadius: '8px',
                color: 'white',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '600',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.opacity = '0.8'
                e.target.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.target.style.opacity = '1'
                e.target.style.transform = 'translateY(0)'
              }}
            >
              خروج
            </button>
          )}
        </nav>
      </header>

      {/* Home Page */}
      {currentPage === 'home' && (
        <main style={{ maxWidth: '1400px', margin: '0 auto', padding: '48px 32px' }}>
          <div style={{
            marginBottom: '48px',
            textAlign: 'center'
          }}>
            <h2 style={{
              fontSize: '48px',
              fontWeight: '900',
              margin: '0 0 16px 0',
              background: GRADIENTS.primary,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-1.5px'
            }}>
              أحدث المنتجات
            </h2>
            <p style={{ fontSize: '16px', color: COLORS.textSecondary, margin: 0 }}>
              اكتشف مجموعتنا المتميزة من الإلكترونيات
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '28px'
          }}>
            {products.map(product => (
              <div
                key={product.id}
                onClick={() => {
                  setSelectedProduct(product)
                  setCurrentPage('details')
                }}
                style={{
                  background: COLORS.surface,
                  borderRadius: '16px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: `1px solid ${COLORS.border}`,
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  transform: 'translateY(0)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-12px)'
                  e.currentTarget.style.boxShadow = '0 20px 50px rgba(99, 102, 241, 0.3)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)'
                }}
              >
                <div style={{ position: 'relative', overflow: 'hidden', height: '240px' }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.4s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(10px)',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '600',
                    border: `1px solid ${COLORS.border}`
                  }}>
                    {product.category}
                  </div>
                </div>

                <div style={{ padding: '20px' }}>
                  <h3 style={{
                    fontSize: '16px',
                    fontWeight: '700',
                    margin: '0 0 8px 0',
                    height: '48px',
                    overflow: 'hidden',
                    display: '-webkit-box',
                    WebkitLineClamp: '2',
                    WebkitBoxOrient: 'vertical'
                  }}>
                    {product.name}
                  </h3>

                  <div style={{ marginBottom: '12px', fontSize: '13px' }}>
                    {renderStars(product.rating || 5)}
                  </div>

                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '16px'
                  }}>
                    <div style={{
                      fontSize: '24px',
                      fontWeight: '800',
                      background: GRADIENTS.primary,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text'
                    }}>
                      {product.price} ₪
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        addToCart(product)
                      }}
                      style={{
                        background: GRADIENTS.accent,
                        color: 'white',
                        border: 'none',
                        padding: '10px 16px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: '600',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 10px 20px rgba(6, 182, 212, 0.2)'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-2px)'
                        e.target.style.boxShadow = '0 15px 30px rgba(6, 182, 212, 0.3)'
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0)'
                        e.target.style.boxShadow = '0 10px 20px rgba(6, 182, 212, 0.2)'
                      }}
                    >
                      إضافة ➕
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {products.length === 0 && !loading && (
            <div style={{
              textAlign: 'center',
              padding: '64px 32px'
            }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>📦</div>
              <p style={{ fontSize: '18px', color: COLORS.textSecondary }}>لا توجد منتجات متاحة حالياً</p>
            </div>
          )}
        </main>
      )}

      {/* Details Page */}
      {currentPage === 'details' && selectedProduct && (
        <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '48px 32px' }}>
          <button
            onClick={() => setCurrentPage('home')}
            style={{
              background: 'transparent',
              border: `1px solid ${COLORS.border}`,
              color: COLORS.text,
              padding: '10px 20px',
              borderRadius: '8px',
              cursor: 'pointer',
              marginBottom: '32px',
              fontWeight: '600',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = COLORS.surface
              e.target.style.borderColor = COLORS.primary
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent'
              e.target.style.borderColor = COLORS.border
            }}
          >
            ← عودة
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'start' }}>
            <div style={{
              borderRadius: '16px',
              overflow: 'hidden',
              height: '500px',
              background: COLORS.surface,
              border: `1px solid ${COLORS.border}`
            }}>
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <div>
              <div style={{ marginBottom: '24px' }}>
                <p style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  color: COLORS.primary,
                  margin: '0 0 8px 0',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>
                  {selectedProduct.category}
                </p>
                <h1 style={{
                  fontSize: '40px',
                  fontWeight: '900',
                  margin: '0 0 12px 0',
                  letterSpacing: '-1px'
                }}>
                  {selectedProduct.name}
                </h1>
                <div style={{ fontSize: '16px', marginBottom: '16px' }}>
                  {renderStars(selectedProduct.rating || 5)}
                </div>
              </div>

              <div style={{
                fontSize: '48px',
                fontWeight: '900',
                background: GRADIENTS.primary,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '24px'
              }}>
                {selectedProduct.price} ₪
              </div>

              <p style={{
                fontSize: '16px',
                lineHeight: '1.8',
                color: COLORS.textSecondary,
                marginBottom: '32px'
              }}>
                {selectedProduct.description || 'منتج عالي الجودة وموثوق'}
              </p>

              <button
                onClick={() => {
                  addToCart(selectedProduct)
                  setCurrentPage('home')
                }}
                style={{
                  width: '100%',
                  padding: '16px',
                  background: GRADIENTS.primary,
                  color: 'white',
                  border: 'none',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: '700',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 15px 35px rgba(99, 102, 241, 0.3)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)'
                  e.target.style.boxShadow = '0 20px 50px rgba(99, 102, 241, 0.4)'
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)'
                  e.target.style.boxShadow = '0 15px 35px rgba(99, 102, 241, 0.3)'
                }}
              >
                إضافة إلى السلة
              </button>
            </div>
          </div>
        </main>
      )}

      {/* Cart Page */}
      {currentPage === 'cart' && (
        <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '48px 32px' }}>
          <button
            onClick={() => setCurrentPage('home')}
            style={{
              background: 'transparent',
              border: `1px solid ${COLORS.border}`,
              color: COLORS.text,
              padding: '10px 20px',
              borderRadius: '8px',
              cursor: 'pointer',
              marginBottom: '32px',
              fontWeight: '600',
              transition: 'all 0.3s ease'
            }}
          >
            ← عودة
          </button>

          <h1 style={{ fontSize: '32px', fontWeight: '900', margin: '0 0 32px 0' }}>🛒 سلة التسوق</h1>

          {cart.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '64px 32px',
              background: COLORS.surface,
              borderRadius: '16px',
              border: `1px dashed ${COLORS.border}`
            }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>🛍️</div>
              <p style={{ fontSize: '18px', color: COLORS.textSecondary, margin: 0 }}>سلة التسوق فارغة</p>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
                {cart.map(item => (
                  <div
                    key={item.cartItemId}
                    style={{
                      background: COLORS.surface,
                      padding: '20px',
                      borderRadius: '12px',
                      border: `1px solid ${COLORS.border}`,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <div>
                      <h3 style={{ fontSize: '16px', fontWeight: '700', margin: '0 0 4px 0' }}>
                        {item.name}
                      </h3>
                      <p style={{ fontSize: '14px', color: COLORS.textSecondary, margin: 0 }}>
                        {item.price} ₪ للواحد
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <button
                        onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                        style={{
                          width: '36px',
                          height: '36px',
                          background: COLORS.danger,
                          border: 'none',
                          borderRadius: '6px',
                          color: 'white',
                          cursor: 'pointer',
                          fontWeight: '600',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => e.target.style.opacity = '0.8'}
                        onMouseLeave={(e) => e.target.style.opacity = '1'}
                      >
                        −
                      </button>

                      <span style={{ minWidth: '30px', textAlign: 'center', fontWeight: '700', fontSize: '16px' }}>
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                        style={{
                          width: '36px',
                          height: '36px',
                          background: COLORS.success,
                          border: 'none',
                          borderRadius: '6px',
                          color: 'white',
                          cursor: 'pointer',
                          fontWeight: '600',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => e.target.style.opacity = '0.8'}
                        onMouseLeave={(e) => e.target.style.opacity = '1'}
                      >
                        +
                      </button>

                      <div style={{ minWidth: '100px', textAlign: 'right', fontWeight: '700', fontSize: '16px', marginLeft: '16px' }}>
                        {(item.price * item.quantity).toFixed(0)} ₪
                      </div>

                      <button
                        onClick={() => removeFromCart(item.cartItemId)}
                        style={{
                          background: 'rgba(239, 68, 68, 0.1)',
                          border: '1px solid rgba(239, 68, 68, 0.3)',
                          borderRadius: '6px',
                          color: COLORS.danger,
                          padding: '8px 12px',
                          cursor: 'pointer',
                          fontWeight: '600',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.background = 'rgba(239, 68, 68, 0.2)'
                          e.target.style.borderColor = COLORS.danger
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.background = 'rgba(239, 68, 68, 0.1)'
                          e.target.style.borderColor = 'rgba(239, 68, 68, 0.3)'
                        }}
                      >
                        حذف
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{
                background: GRADIENTS.primary,
                padding: '24px',
                borderRadius: '12px',
                marginBottom: '24px'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '16px'
                }}>
                  <span style={{ fontSize: '16px', opacity: 0.9 }}>المجموع الجزئي:</span>
                  <span style={{ fontSize: '16px', opacity: 0.9 }}>{total.toFixed(0)} ₪</span>
                </div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingTop: '16px',
                  borderTop: '1px solid rgba(255,255,255,0.2)',
                  fontSize: '20px',
                  fontWeight: '700'
                }}>
                  <span>الإجمالي:</span>
                  <span>{total.toFixed(0)} ₪</span>
                </div>
              </div>

              <button
                onClick={sendOrderToWhatsApp}
                style={{
                  width: '100%',
                  padding: '16px',
                  background: GRADIENTS.success,
                  color: 'white',
                  border: 'none',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  fontWeight: '700',
                  fontSize: '16px',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 15px 35px rgba(16, 185, 129, 0.3)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)'
                  e.target.style.boxShadow = '0 20px 50px rgba(16, 185, 129, 0.4)'
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)'
                  e.target.style.boxShadow = '0 15px 35px rgba(16, 185, 129, 0.3)'
                }}
              >
                📲 إتمام الطلب عبر واتس آب
              </button>
            </>
          )}
        </main>
      )}

      {/* Admin Page */}
      {currentPage === 'admin' && isAdminLoggedIn && (
        <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '48px 32px' }}>
          <div style={{ marginBottom: '48px' }}>
            <h1 style={{ fontSize: '32px', fontWeight: '900', margin: 0 }}>🎛️ لوحة التحكم</h1>
          </div>

          <div style={{
            background: COLORS.surface,
            padding: '32px',
            borderRadius: '16px',
            border: `1px solid ${COLORS.border}`,
            marginBottom: '32px'
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700', margin: '0 0 24px 0' }}>➕ إضافة منتج جديد</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              <input
                placeholder="اسم المنتج"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                style={{
                  padding: '12px 16px',
                  background: COLORS.background,
                  border: `1.5px solid ${COLORS.border}`,
                  borderRadius: '8px',
                  color: COLORS.text,
                  fontSize: '14px',
                  transition: 'all 0.2s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = COLORS.primary}
                onBlur={(e) => e.target.style.borderColor = COLORS.border}
              />

              <input
                type="number"
                placeholder="السعر (شيكل)"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                style={{
                  padding: '12px 16px',
                  background: COLORS.background,
                  border: `1.5px solid ${COLORS.border}`,
                  borderRadius: '8px',
                  color: COLORS.text,
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = COLORS.primary}
                onBlur={(e) => e.target.style.borderColor = COLORS.border}
              />
            </div>

            <input
              placeholder="الفئة"
              value={newProduct.category}
              onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: COLORS.background,
                border: `1.5px solid ${COLORS.border}`,
                borderRadius: '8px',
                color: COLORS.text,
                fontSize: '14px',
                marginBottom: '16px',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = COLORS.primary}
              onBlur={(e) => e.target.style.borderColor = COLORS.border}
            />

            <textarea
              placeholder="وصف المنتج"
              value={newProduct.description}
              onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: COLORS.background,
                border: `1.5px solid ${COLORS.border}`,
                borderRadius: '8px',
                color: COLORS.text,
                fontSize: '14px',
                minHeight: '100px',
                resize: 'vertical',
                marginBottom: '16px',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = COLORS.primary}
              onBlur={(e) => e.target.style.borderColor = COLORS.border}
            />

            <button
              onClick={handleAddProduct}
              style={{
                width: '100%',
                padding: '12px',
                background: GRADIENTS.primary,
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '700',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
            >
              إضافة المنتج
            </button>
          </div>

          <div style={{
            background: COLORS.surface,
            padding: '32px',
            borderRadius: '16px',
            border: `1px solid ${COLORS.border}`
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700', margin: '0 0 24px 0' }}>📦 المنتجات</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {products.map(p => (
                <div
                  key={p.id}
                  style={{
                    background: COLORS.background,
                    padding: '16px',
                    borderRadius: '8px',
                    border: `1px solid ${COLORS.border}`,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <h4 style={{ fontSize: '14px', fontWeight: '700', margin: '0 0 4px 0' }}>
                      {p.name}
                    </h4>
                    <p style={{ fontSize: '13px', color: COLORS.textSecondary, margin: 0 }}>
                      {p.price} ₪ • {p.category}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDeleteProduct(p.id)}
                    style={{
                      background: COLORS.danger,
                      border: 'none',
                      color: 'white',
                      padding: '8px 16px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.opacity = '0.8'}
                    onMouseLeave={(e) => e.target.style.opacity = '1'}
                  >
                    حذف
                  </button>
                </div>
              ))}
            </div>

            {products.length === 0 && (
              <div style={{ textAlign: 'center', padding: '32px', color: COLORS.textSecondary }}>
                لا توجد منتجات متاحة
              </div>
            )}
          </div>
        </main>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '32px',
          right: '32px',
          background: COLORS.success,
          color: 'white',
          padding: '16px 24px',
          borderRadius: '10px',
          fontSize: '14px',
          fontWeight: '600',
          boxShadow: '0 20px 50px rgba(16, 185, 129, 0.3)',
          animation: 'slideInUp 0.4s ease',
          zIndex: 1000
        }}>
          {toastMessage}
          <style>{`
            @keyframes slideInUp {
              from {
                opacity: 0;
                transform: translateY(20px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          `}</style>
        </div>
      )}
    </div>
  )
}

export default App