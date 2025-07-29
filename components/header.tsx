"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { Menu, X, Sun, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "next-themes"
import { useColor } from "./color-context"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const { primaryColor, setPrimaryColor } = useColor()

  const colorOptions = [
    { value: "#ec4899", label: "Rose" },
    { value: "#3b82f6", label: "Bleu" },
    { value: "#10b981", label: "Vert" },
    { value: "#f59e0b", label: "Orange" },
    { value: "#8b5cf6", label: "Violet" },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const navItems = [
    { name: "Accueil", path: "/" },
    { name: "Jouer", path: "/play" },
    { name: "Règles", path: "/rules" },
    { name: "À propos", path: "/about" },

  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <motion.div
            className="relative w-8 h-8 grid grid-cols-2 grid-rows-2 gap-1"
            whileHover={{ rotate: 90 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="rounded-full"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1 }}
              style={{ backgroundColor: primaryColor }}
            />
            <motion.div
              className="rounded-full opacity-70"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              style={{ backgroundColor: primaryColor }}
            />
            <motion.div
              className="rounded-full opacity-70"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 }}
              style={{ backgroundColor: primaryColor }}
            />
            <motion.div
              className="rounded-full"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4 }}
              style={{ backgroundColor: primaryColor }}
            />
          </motion.div>
          <span className="text-xl font-bold">Quarto</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`relative font-medium transition-colors ${
                pathname === item.path ? "text-primary" : "text-foreground/70 hover:text-foreground"
              }`}
            >
              {item.name}
              {pathname === item.path && (
                <motion.div
                  className="absolute -bottom-1 left-0 right-0 h-0.5"
                  style={{ backgroundColor: primaryColor }}
                  layoutId="navbar-indicator"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Select value={primaryColor} onValueChange={setPrimaryColor}>
            <SelectTrigger className="w-[130px] h-9">
              <SelectValue placeholder="Couleur" />
            </SelectTrigger>
            <SelectContent>
              {colorOptions.map((color) => (
                <SelectItem key={color.value} value={color.value}>
                  <div className="flex items-center">
                    <div className="w-4 h-4 rounded-full mr-2" style={{ backgroundColor: color.value }} />
                    {color.label}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full"
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Changer de thème</span>
          </Button>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <motion.div
        className="md:hidden overflow-hidden"
        initial={{ height: 0 }}
        animate={{ height: isOpen ? "auto" : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <nav className="flex flex-col gap-2 p-4 bg-background/95 backdrop-blur-sm">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`py-2 px-4 rounded-md transition-colors ${
                pathname === item.path ? "font-medium" : "hover:bg-muted"
              }`}
              style={{
                backgroundColor: pathname === item.path ? `${primaryColor}20` : undefined,
                color: pathname === item.path ? primaryColor : undefined,
              }}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </motion.div>
    </header>
  )
}

