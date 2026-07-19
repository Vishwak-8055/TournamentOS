# 🚀 TournamentOS Deployment Guide

Complete guide for deploying TournamentOS to Vercel and production environments.

---

## 📋 Pre-Deployment Checklist

- [ ] All code committed to Git
- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Database migrations complete
- [ ] Security review completed
- [ ] Performance optimized
- [ ] Analytics configured
- [ ] Error tracking setup (Sentry)
- [ ] Monitoring configured
- [ ] Documentation updated

---

## 🌐 Vercel Deployment (Recommended)

### Step 1: Prepare Repository

```bash
# Initialize git if not already done
git init

# Add remote
git remote add origin https://github.com/your-org/tournamentOS.git

# Push to GitHub
git push -u origin main
```

### Step 2: Create Vercel Project

1. Go to [vercel.com](https://vercel.com/dashboard)
2. Click "New Project"
3. Select "Import Git Repository"
4. Choose your GitHub organization and repository
5. Click "Import"

### Step 3: Configure Environment Variables

In Vercel Dashboard:
1. Go to Project Settings → Environment Variables
2. Add the following variables:

```
NEXT_PUBLIC_API_URL=https://your-domain.com/api
NEXT_PUBLIC_WS_URL=wss://your-domain.com
DATABASE_URL=postgresql://user:pass@db.host/dbname
REDIS_URL=redis://cache.host:6379
OPENAI_API_KEY=sk-your-key
AUTH_SECRET=generate-secure-random-key
```

### Step 4: Deploy

1. Click "Deploy"
2. Vercel automatically builds and deploys
3. You'll receive a deployment URL
4. Custom domain can be added in Settings

---

## 🔄 Continuous Deployment

### GitHub Actions (Auto-deploy on push)

The project includes GitHub Actions workflows. On each push to `main`:
1. Tests run automatically
2. Build is created
3. If successful, deploys to Vercel
4. Preview deployments for PRs

### Manual Deployment

```bash
# Using Vercel CLI
vercel --prod

# Rollback to previous deployment
vercel rollback
```

---

## 🏗️ Building Locally

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

### Testing Production Build

```bash
# Build
npm run build

# Analyze bundle size
npm run analyze

# Test locally
npm start

# Visit http://localhost:3000
```

---

## 📊 Performance Optimization

### Lighthouse Scores Target
- Performance: > 90
- Accessibility: > 95
- Best Practices: > 95
- SEO: > 95

### Optimization Steps

1. **Image Optimization**
   - Use Next.js Image component
   - WebP format support
   - Lazy loading enabled

2. **Code Splitting**
   - Dynamic imports for heavy components
   - Route-based code splitting
   - Tree shaking enabled

3. **Caching Strategy**
   - Edge caching at CDN
   - Browser caching headers
   - API response caching

4. **Database Optimization**
   - Connection pooling
   - Query optimization
   - Indexing strategy

---

## 🔐 Security Hardening

### Essential Security Measures

1. **Environment Variables**
   - Never commit secrets to Git
   - Use `.env.local` for local development
   - Use Vercel secure environment variables

2. **HTTPS/SSL**
   - Automatic SSL with Vercel
   - HSTS header enabled
   - Certificate auto-renewal

3. **API Security**
   - Rate limiting enabled
   - CORS properly configured
   - Input validation on all endpoints
   - SQL injection prevention

4. **Database Security**
   - Connection encryption
   - Strong passwords
   - Principle of least privilege
   - Regular backups

5. **Authentication**
   - Secure session management
   - JWT token refresh strategy
   - Password hashing (bcrypt)
   - Two-factor authentication

---

## 📈 Monitoring & Alerting

### Vercel Analytics
1. Dashboard → Analytics
2. Monitor:
   - Request count
   - Response times
   - Error rates
   - Bandwidth usage

### Error Tracking (Sentry)

```bash
# Install Sentry
npm install @sentry/nextjs

# Configure in next.config.js
```

### Performance Monitoring

- Vercel Web Analytics
- Real User Monitoring (RUM)
- Core Web Vitals tracking
- Custom event tracking

---

## 📝 Logging Strategy

### Application Logs
```typescript
// Use structured logging
console.log(JSON.stringify({
  timestamp: new Date().toISOString(),
  level: 'info',
  message: 'Event occurred',
  metadata: { /* ... */ },
}));
```

### Log Aggregation
- Vercel Logs (built-in)
- CloudWatch / ELK Stack
- Datadog / New Relic
- Splunk integration

---

## 🔄 Rollback Procedures

### Quick Rollback
```bash
# List recent deployments
vercel list

# Rollback to specific deployment
vercel rollback <deployment-id>
```

### Database Rollback
```bash
# List migrations
npm run migration:list

# Rollback migration
npm run migration:rollback --version=<version>
```

---

## 📦 Database Management

### Migrations

```bash
# Create migration
npm run migration:create --name=describe_change

# Run migrations
npm run migration:up

# Rollback migration
npm run migration:down
```

### Backups

```bash
# Automatic daily backups recommended
# Store backups in S3 or similar

# Manual backup
pg_dump database_name > backup.sql

# Restore from backup
psql database_name < backup.sql
```

---

## 🧪 Testing in Production

### Staging Environment

1. Create staging branch
2. Deploy to staging subdomain
3. Run full test suite
4. Performance testing
5. Security scanning

### Canary Deployments

```
10% traffic → new version
Monitor for 1 hour
50% traffic → new version
Monitor for 1 hour
100% traffic → full rollout
```

---

## 🆘 Troubleshooting Deployments

### Build Failures

```bash
# Clear Vercel cache
vercel env pull  # Pull env vars
rm -rf .next
npm install
npm run build
```

### Timeout Issues

- Increase timeout in vercel.json
- Optimize database queries
- Use serverless functions for long operations

### Memory Issues

- Check function memory allocation
- Optimize bundle size
- Use streaming for large responses

### Database Connection Issues

- Verify connection string
- Check database firewall rules
- Test with management tool
- Review connection pool settings

---

## 📞 Support & Escalation

### Vercel Support
- Dashboard → Help
- Discord community
- Email support (pro plans)

### Incident Response

1. **Alert Received**
   - Acknowledge incident
   - Notify team

2. **Investigation**
   - Check logs
   - Monitor metrics
   - Identify root cause

3. **Resolution**
   - Apply fix or rollback
   - Deploy solution
   - Verify recovery

4. **Post-Incident**
   - Document incident
   - Root cause analysis
   - Preventive measures

---

## 🎯 Best Practices

### Deployment Best Practices
- Deploy during business hours
- Have rollback plan
- Monitor for 30+ minutes post-deploy
- Communicate changes to team
- Keep detailed changelog

### Zero-Downtime Deployments
- Use blue-green deployments
- Database backward compatibility
- Gradual traffic shifting
- Health check endpoints

### Security Best Practices
- Regular security audits
- Dependency updates
- OWASP compliance
- Penetration testing
- Security headers configuration

---

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Security Checklist](https://cheatsheetseries.owasp.org/)
- [Performance Guidelines](https://web.dev/performance/)

---

**Deployment successful? 🎉 Don't forget to celebrate and monitor!**
