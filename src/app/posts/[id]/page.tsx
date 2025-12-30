import { notFound } from 'next/navigation';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Badge from 'react-bootstrap/Badge';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { posts } from '@/data/posts';

export async function generateStaticParams() {
  return posts.map((post) => ({
    id: post.id,
  }));
}

export default function PostPage({ params }: { params: { id: string } }) {
  const post = posts.find((p) => p.id === params.id);

  if (!post) {
    notFound();
  }

  const formatDate = (dateString: string) => {
    return format(new Date(dateString), 'yyyy年MM月dd日', { locale: zhCN });
  };

  return (
    <Container style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <Row>
        <Col lg={2}></Col>
        <Col lg={8}>
          <Card
            style={{
              border: 'none',
              borderRadius: '20px',
              boxShadow: '0 4px 30px rgba(0,0,0,0.1)',
              overflow: 'hidden',
            }}
          >
            <Card.Body style={{ padding: '50px' }}>
              <Link
                href="/"
                style={{
                  display: 'inline-block',
                  marginBottom: '24px',
                  color: '#4a90e2',
                  textDecoration: 'none',
                  fontWeight: 600,
                }}
              >
                ← 返回首页
              </Link>

              <div className="mb-4">
                <Badge
                  bg="primary"
                  style={{
                    backgroundColor: '#4a90e2',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                  }}
                >
                  {post.category}
                </Badge>
                <span className="ms-3 text-muted" style={{ fontSize: '0.95rem' }}>
                  📖 {post.readTime}
                </span>
              </div>

              <h1
                style={{
                  fontWeight: 800,
                  fontSize: '2.5rem',
                  marginBottom: '24px',
                  color: '#1a1a2e',
                  lineHeight: '1.3',
                }}
              >
                {post.title}
              </h1>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  marginBottom: '32px',
                  paddingBottom: '24px',
                  borderBottom: '2px solid #f0f0f0',
                }}
              >
                <div
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    backgroundColor: '#4a90e2',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 700,
                    fontSize: '1.2rem',
                  }}
                >
                  {post.author.charAt(0)}
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: '#1a1a2e', fontSize: '1.05rem' }}>
                    {post.author}
                  </div>
                  <div style={{ color: '#666', fontSize: '0.95rem' }}>
                    {formatDate(post.date)}
                  </div>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <Badge
                    key={tag}
                    bg="light"
                    text="dark"
                    style={{
                      backgroundColor: '#f0f0f0',
                      padding: '6px 14px',
                      borderRadius: '14px',
                      fontSize: '0.9rem',
                      fontWeight: 500,
                    }}
                  >
                    #{tag}
                  </Badge>
                ))}
              </div>

              <div
                style={{
                  fontSize: '1.15rem',
                  lineHeight: '1.9',
                  color: '#333',
                  marginBottom: '40px',
                  padding: '20px',
                  backgroundColor: '#f8f9fa',
                  borderRadius: '12px',
                  borderLeft: '4px solid #4a90e2',
                }}
              >
                {post.excerpt}
              </div>

              <div
                style={{
                  fontSize: '1.1rem',
                  lineHeight: '1.8',
                  color: '#2d2d2d',
                }}
                className="markdown-content"
              >
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    h1: ({ children }) => (
                      <h1
                        style={{
                          fontSize: '2rem',
                          fontWeight: 700,
                          marginTop: '40px',
                          marginBottom: '20px',
                          color: '#1a1a2e',
                        }}
                      >
                        {children}
                      </h1>
                    ),
                    h2: ({ children }) => (
                      <h2
                        style={{
                          fontSize: '1.6rem',
                          fontWeight: 700,
                          marginTop: '32px',
                          marginBottom: '16px',
                          color: '#1a1a2e',
                          paddingBottom: '8px',
                          borderBottom: '2px solid #4a90e2',
                        }}
                      >
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3
                        style={{
                          fontSize: '1.4rem',
                          fontWeight: 600,
                          marginTop: '28px',
                          marginBottom: '12px',
                          color: '#2d2d2d',
                        }}
                      >
                        {children}
                      </h3>
                    ),
                    p: ({ children }) => (
                      <p
                        style={{
                          marginBottom: '16px',
                          lineHeight: '1.8',
                        }}
                      >
                        {children}
                      </p>
                    ),
                    code: ({ children }) => (
                      <code
                        style={{
                          backgroundColor: '#f4f4f4',
                          padding: '2px 8px',
                          borderRadius: '4px',
                          fontSize: '0.9em',
                          color: '#e83e8c',
                          fontFamily: 'monospace',
                        }}
                      >
                        {children}
                      </code>
                    ),
                    pre: ({ children }) => (
                      <pre
                        style={{
                          backgroundColor: '#1a1a2e',
                          color: '#e0e0e0',
                          padding: '20px',
                          borderRadius: '12px',
                          overflowX: 'auto',
                          marginBottom: '24px',
                          fontSize: '0.95rem',
                          lineHeight: '1.6',
                        }}
                      >
                        {children}
                      </pre>
                    ),
                    ul: ({ children }) => (
                      <ul
                        style={{
                          marginBottom: '20px',
                          paddingLeft: '24px',
                        }}
                      >
                        {children}
                      </ul>
                    ),
                    ol: ({ children }) => (
                      <ol
                        style={{
                          marginBottom: '20px',
                          paddingLeft: '24px',
                        }}
                      >
                        {children}
                      </ol>
                    ),
                    li: ({ children }) => (
                      <li
                        style={{
                          marginBottom: '8px',
                          lineHeight: '1.7',
                        }}
                      >
                        {children}
                      </li>
                    ),
                    blockquote: ({ children }) => (
                      <blockquote
                        style={{
                          borderLeft: '4px solid #4a90e2',
                          paddingLeft: '20px',
                          margin: '24px 0',
                          fontStyle: 'italic',
                          color: '#666',
                        }}
                      >
                        {children}
                      </blockquote>
                    ),
                  }}
                >
                  {post.content}
                </ReactMarkdown>
              </div>

              <div
                style={{
                  marginTop: '50px',
                  paddingTop: '30px',
                  borderTop: '2px solid #f0f0f0',
                }}
              >
                <Link
                  href="/"
                  className="btn btn-primary"
                  style={{
                    backgroundColor: '#4a90e2',
                    border: 'none',
                    padding: '12px 32px',
                    borderRadius: '25px',
                    fontWeight: 600,
                    fontSize: '1rem',
                  }}
                >
                  ← 返回首页
                </Link>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={2}></Col>
      </Row>
    </Container>
  );
}