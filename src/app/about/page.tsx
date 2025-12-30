'use client';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <Container style={{ paddingTop: '60px', paddingBottom: '80px' }}>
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

              <h1
                style={{
                  fontWeight: 800,
                  fontSize: '2.5rem',
                  marginBottom: '30px',
                  color: '#1a1a2e',
                }}
              >
                关于 MyBlog
              </h1>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '24px',
                  marginBottom: '40px',
                }}
              >
                <div
                  style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 800,
                    fontSize: '2.5rem',
                  }}
                >
                  M
                </div>
                <div>
                  <h2
                    style={{
                      fontWeight: 700,
                      fontSize: '1.8rem',
                      marginBottom: '8px',
                      color: '#1a1a2e',
                    }}
                  >
                    MyBlog
                  </h2>
                  <p style={{ color: '#666', fontSize: '1.1rem' }}>
                    技术博客 · 知识分享 · 学习记录
                  </p>
                </div>
              </div>

              <div
                style={{
                  fontSize: '1.1rem',
                  lineHeight: '1.9',
                  color: '#333',
                  marginBottom: '30px',
                }}
              >
                <p>
                  欢迎来到 MyBlog！这是一个专注于技术分享和个人学习的博客平台。在这里，我会分享我在前端开发、软件工程、设计模式等领域的学习心得和实践经验。
                </p>
                <p>
                  我相信知识的价值在于分享。通过写博客，我不仅能够整理和巩固自己的知识，也希望能够帮助到其他开发者。每一篇文章都是我精心准备的学习笔记，包含了深入的思考和实践经验。
                </p>
              </div>

              <h3
                style={{
                  fontWeight: 700,
                  fontSize: '1.8rem',
                  marginBottom: '20px',
                  color: '#1a1a2e',
                  marginTop: '40px',
                }}
              >
                博客特色
              </h3>

              <Row className="mb-4">
                <Col md={6} className="mb-3">
                  <Card
                    style={{
                      border: 'none',
                      borderRadius: '12px',
                      padding: '24px',
                      backgroundColor: '#f8f9fa',
                      height: '100%',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '2.5rem',
                        marginBottom: '12px',
                      }}
                    >
                      📚
                    </div>
                    <h4
                      style={{
                        fontWeight: 700,
                        fontSize: '1.3rem',
                        marginBottom: '12px',
                        color: '#1a1a2e',
                      }}
                    >
                      深入浅出
                    </h4>
                    <p style={{ color: '#666', lineHeight: '1.7' }}>
                      将复杂的技术概念用简单易懂的语言解释清楚，帮助读者快速理解
                    </p>
                  </Card>
                </Col>
                <Col md={6} className="mb-3">
                  <Card
                    style={{
                      border: 'none',
                      borderRadius: '12px',
                      padding: '24px',
                      backgroundColor: '#f8f9fa',
                      height: '100%',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '2.5rem',
                        marginBottom: '12px',
                      }}
                    >
                      💡
                    </div>
                    <h4
                      style={{
                        fontWeight: 700,
                        fontSize: '1.3rem',
                        marginBottom: '12px',
                        color: '#1a1a2e',
                      }}
                    >
                      实践导向
                    </h4>
                    <p style={{ color: '#666', lineHeight: '1.7' }}>
                      注重实际应用，提供可操作的代码示例和最佳实践
                    </p>
                  </Card>
                </Col>
              </Row>

              <Row className="mb-4">
                <Col md={6} className="mb-3">
                  <Card
                    style={{
                      border: 'none',
                      borderRadius: '12px',
                      padding: '24px',
                      backgroundColor: '#f8f9fa',
                      height: '100%',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '2.5rem',
                        marginBottom: '12px',
                      }}
                    >
                      🎯
                    </div>
                    <h4
                      style={{
                        fontWeight: 700,
                        fontSize: '1.3rem',
                        marginBottom: '12px',
                        color: '#1a1a2e',
                      }}
                    >
                      持续更新
                    </h4>
                    <p style={{ color: '#666', lineHeight: '1.7' }}>
                      紧跟技术发展，及时分享最新的技术趋势和工具
                    </p>
                  </Card>
                </Col>
                <Col md={6} className="mb-3">
                  <Card
                    style={{
                      border: 'none',
                      borderRadius: '12px',
                      padding: '24px',
                      backgroundColor: '#f8f9fa',
                      height: '100%',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '2.5rem',
                        marginBottom: '12px',
                      }}
                    >
                      🤝
                    </div>
                    <h4
                      style={{
                        fontWeight: 700,
                        fontSize: '1.3rem',
                        marginBottom: '12px',
                        color: '#1a1a2e',
                      }}
                    >
                      互动交流
                    </h4>
                    <p style={{ color: '#666', lineHeight: '1.7' }}>
                      欢迎留言讨论，一起学习，共同进步
                    </p>
                  </Card>
                </Col>
              </Row>

              <h3
                style={{
                  fontWeight: 700,
                  fontSize: '1.8rem',
                  marginBottom: '20px',
                  color: '#1a1a2e',
                  marginTop: '40px',
                }}
              >
                技术栈
              </h3>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px',
                  marginBottom: '30px',
                }}
              >
                {[
                  'Next.js',
                  'React',
                  'TypeScript',
                  'Tailwind CSS',
                  'Node.js',
                  'Git',
                ].map((tech) => (
                  <span
                    key={tech}
                    style={{
                      padding: '8px 20px',
                      backgroundColor: '#e3f2fd',
                      color: '#4a90e2',
                      borderRadius: '20px',
                      fontWeight: 600,
                      fontSize: '0.95rem',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div
                style={{
                  marginTop: '50px',
                  paddingTop: '30px',
                  borderTop: '2px solid #f0f0f0',
                  textAlign: 'center',
                }}
              >
                <p style={{ color: '#666', fontSize: '1.1rem', marginBottom: '20px' }}>
                  感谢你的访问！希望我的博客对你有所帮助。
                </p>
                <Link
                  href="/"
                  style={{
                    display: 'inline-block',
                    backgroundColor: '#4a90e2',
                    color: 'white',
                    padding: '12px 32px',
                    borderRadius: '25px',
                    fontWeight: 600,
                    fontSize: '1rem',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(74, 144, 226, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  浏览文章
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