# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

We take security seriously. If you discover a security vulnerability, please follow these steps:

### Private Disclosure

1. **DO NOT** create a public GitHub issue
2. Email security concerns to: [your-security-email@example.com]
3. Include detailed information about the vulnerability
4. Provide steps to reproduce if possible

### What to Include

- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if available)

### Response Timeline

- **24 hours**: Initial response acknowledging receipt
- **72 hours**: Initial assessment and severity classification
- **7 days**: Detailed response with timeline for fix

## Security Features

This application implements several security measures:

- **CSRF Protection**: All state-changing requests include CSRF tokens
- **Input Validation**: API keys are validated before use
- **Error Sanitization**: Sensitive data is removed from error messages
- **Security Headers**: CSP, X-Frame-Options, and XSS protection
- **Secure Storage**: API keys stored in localStorage only (client-side)

## Best Practices

When using this application:

1. **Use HTTPS**: Always deploy with SSL/TLS encryption
2. **Production Keys**: Use production Square API keys for live environments
3. **Regular Updates**: Keep dependencies updated
4. **Access Control**: Limit access to production deployments
5. **Monitoring**: Monitor for unusual API usage patterns

## Dependencies

We regularly audit dependencies for security vulnerabilities:

- Automated security updates via GitHub Dependabot
- Regular manual security reviews
- Override vulnerable packages when possible

## Responsible Disclosure

We appreciate security researchers who responsibly disclose vulnerabilities. We commit to:

- Acknowledging your contribution
- Working with you to understand and fix the issue
- Crediting you in our security advisories (if desired)
- Providing updates on our progress