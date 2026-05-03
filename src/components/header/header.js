'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import './header.css'

function header() {

    const pathname = usePathname();

  return (
    <header>
        <nav>
            <div className="logo">
                <div className="circle"></div>
                <h3>Inventory Management</h3>
            </div>

            <ul>
                <li><Link href="/" className={pathname === '/' ? 'active' : ''}>Products</Link></li>
                <li><Link href="/dashboard" className={pathname === '/dashboard' ? 'active' : ''}>Dashboard</Link></li>
            </ul>
        </nav>
    </header>
  )
}

export default header
