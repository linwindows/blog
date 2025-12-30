'use client';

import Card from 'react-bootstrap/Card';
import Badge from 'react-bootstrap/Badge';
import Link from 'next/link';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { Post } from '@/data/posts';
import { useState } from 'react';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const formatDate = (dateString: string) => {
    return format(new Date(dateString), 'yyyy年MM月dd日', { locale: zhCN });
  };

  return (
    <Card
      className="post-card h-100"
      style={{
        border: 'none',
        borderRadius: '16px',
        boxShadow: isHovered ? '0 8px 30px rgba(0,0,0,0.12)' : '0 4px 20px rgba(0,0,0,0.08)',
        transition: 'all 0.3s ease',
        overflow: 'hidden',
        transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Card.Body className="d-flex flex-column">
        <div className="mb-3">
          <Badge
            bg="primary"
            style={{
              backgroundColor: '#4a90e2',
              padding: '6px 14px',
              borderRadius: '20px',
              fontWeight: 500,
            }}
          >
            {post.category}
          </Badge>
          <span className="ms-2 text-muted" style={{ fontSize: '0.85rem' }}>
            📖 {post.readTime}
          </span>
        </div>

        <Card.Title
          as={Link}
          href={`/posts/${post.id}`}
          style={{
            fontWeight: 700,
            fontSize: '1.4rem',
            color: '#1a1a2e',
            textDecoration: 'none',
            marginBottom: '12px',
            lineHeight: '1.4',
            transition: 'color 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = '#4a90e2';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = '#1a1a2e';
          }}
        >
          {post.title}
        </Card.Title>

        <Card.Text
          style={{
            color: '#666',
            fontSize: '1rem',
            lineHeight: '1.7',
            marginBottom: '16px',
            flex: 1,
          }}
        >
          {post.excerpt}
        </Card.Text>

        <div className="d-flex flex-wrap gap-2 mb-3">
          {post.tags.map((tag) => (
            <Badge
              key={tag}
              bg="light"
              text="dark"
              style={{
                backgroundColor: '#f0f0f0',
                padding: '4px 12px',
                borderRadius: '12px',
                fontSize: '0.8rem',
                fontWeight: 500,
              }}
            >
              #{tag}
            </Badge>
          ))}
        </div>

        <div className="d-flex justify-content-between align-items-center pt-3 border-top">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.9rem',
              color: '#666',
            }}
          >
            <span style={{ fontWeight: 600, color: '#4a90e2' }}>
              {post.author}
            </span>
            <span>·</span>
            <span>{formatDate(post.date)}</span>
          </div>
          <Link
            href={`/posts/${post.id}`}
            style={{
              color: '#4a90e2',
              textDecoration: 'none',
              fontWeight: 600,
              padding: 0,
            }}
          >
            阅读更多 →
          </Link>
        </div>
      </Card.Body>
    </Card>
  );
}