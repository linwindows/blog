import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import PostCard from '@/components/PostCard';
import { posts } from '@/data/posts';

export default function Home() {
  return (
    <>
      <div
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '100px 0 80px',
          marginBottom: '40px',
        }}
      >
        <Container>
          <div className="text-center text-white">
            <h1
              style={{
                fontWeight: 800,
                fontSize: '3.5rem',
                marginBottom: '20px',
                textShadow: '0 4px 20px rgba(0,0,0,0.2)',
              }}
            >
              欢迎来到 MyBlog
            </h1>
            <p
              style={{
                fontSize: '1.3rem',
                opacity: 0.95,
                maxWidth: '700px',
                margin: '0 auto',
                lineHeight: '1.8',
              }}
            >
              探索技术世界，分享学习心得。这里汇集了前端开发、设计模式、性能优化等精彩内容。
            </p>
          </div>
        </Container>
      </div>

      <Container>
        <div className="mb-5">
          <h2
            style={{
              fontWeight: 700,
              fontSize: '2rem',
              marginBottom: '8px',
              color: '#1a1a2e',
            }}
          >
            最新文章
          </h2>
          <p style={{ color: '#666', fontSize: '1.1rem' }}>
            发现最新的技术见解和实用教程
          </p>
        </div>

        <Row>
          {posts.map((post) => (
            <Col key={post.id} md={6} lg={4} className="mb-4">
              <PostCard post={post} />
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
}