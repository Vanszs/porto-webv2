module.exports = {
  apps: [{
    name: 'porto-web',
    script: '.next/standalone/server.js',
    cwd: '/home/bevan/code/porto-web',
    env: {
      PORT: 8080,
      NODE_ENV: 'production',
      HOSTNAME: '0.0.0.0'
    }
  }]
}
