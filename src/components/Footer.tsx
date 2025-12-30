import Container from 'react-bootstrap/Container';

export default function Footer() {
  const year = new Date().getFullYear();
  const icpNumber = process.env.NEXT_PUBLIC_ICP_NUMBER;
  const beianNumber = process.env.NEXT_PUBLIC_BEIAN_NUMBER;

  return (
    <footer
      style={{
        backgroundColor: '#1a1a2e',
        color: '#e0e0e0',
        padding: '40px 0',
        marginTop: '80px',
      }}
    >
      <Container>
        <div className="text-center">
          <h5
            style={{
              fontWeight: 700,
              marginBottom: '16px',
              color: '#64ffda',
            }}
          >
            MyBlog
          </h5>
          <p
            style={{
              color: '#999',
              marginBottom: '24px',
              maxWidth: '600px',
              margin: '0 auto 24px',
            }}
          >
            分享技术见解，记录学习历程。欢迎来到我的个人博客！
          </p>
          <div
            style={{
              borderTop: '1px solid #333',
              paddingTop: '24px',
              fontSize: '0.9rem',
              color: '#666',
            }}
          >
            <div style={{ marginBottom: '8px' }}>
              © {year} MyBlog. 用 ❤️ 构建
            </div>
            {(icpNumber || beianNumber) && (
              <div style={{ marginTop: '8px', fontSize: '0.85rem' }}>
                {icpNumber && (
                  <a
                    href="https://beian.miit.gov.cn/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: '#888',
                      textDecoration: 'none',
                      marginRight: beianNumber ? '16px' : '0',
                    }}
                  >
                    {icpNumber}
                  </a>
                )}
                {beianNumber && (
                  <a
                    href="https://beian.mps.gov.cn/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: '#888',
                      textDecoration: 'none',
                    }}
                  >
                    {beianNumber}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </Container>
    </footer>
  );
}