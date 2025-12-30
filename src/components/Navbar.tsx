'use client';

import { useState, useEffect } from 'react';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Button from 'react-bootstrap/Button';
import Link from 'next/link';

export default function BlogNavbar() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute('data-bs-theme', savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-bs-theme', newTheme);
  };

  return (
    <Navbar
      expand="lg"
      className={`blog-navbar ${theme === 'dark' ? 'navbar-dark' : 'navbar-light'}`}
      style={{
        backgroundColor: theme === 'dark' ? '#1a1a2e' : '#ffffff',
        borderBottom: `1px solid ${theme === 'dark' ? '#333' : '#e0e0e0'}`,
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      }}
    >
      <Container>
        <Navbar.Brand
          as={Link}
          href="/"
          style={{
            fontWeight: 700,
            fontSize: '1.5rem',
            color: theme === 'dark' ? '#64ffda' : '#4a90e2',
          }}
        >
          MyBlog
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link
              as={Link}
              href="/"
              style={{
                color: theme === 'dark' ? '#e0e0e0' : '#333',
                fontWeight: 500,
              }}
            >
              首页
            </Nav.Link>
            <Nav.Link
              as={Link}
              href="/about"
              style={{
                color: theme === 'dark' ? '#e0e0e0' : '#333',
                fontWeight: 500,
              }}
            >
              关于
            </Nav.Link>
          </Nav>
          <Button
            variant={theme === 'dark' ? 'outline-light' : 'outline-dark'}
            onClick={toggleTheme}
            style={{
              borderRadius: '20px',
              padding: '6px 16px',
              fontWeight: 500,
            }}
          >
            {theme === 'light' ? '🌙 深色' : '☀️ 浅色'}
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}