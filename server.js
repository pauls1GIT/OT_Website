import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'dist');
const recipient = 'paulsavu99@gmail.com';
const port = Number(process.env.DATABRICKS_APP_PORT || process.env.PORT || 8000);
const mailer = process.env.GMAIL_APP_PASSWORD
  ? nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user: recipient, pass: process.env.GMAIL_APP_PASSWORD },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    })
  : null;

const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mp4': 'video/mp4',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

function sendJson(response, status, message) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify({ message }));
}

async function readBody(request) {
  let body = '';
  for await (const chunk of request) {
    body += chunk;
    if (body.length > 12000) throw new Error('Request too large');
  }
  return JSON.parse(body);
}

function validFields(fields) {
  const name = typeof fields.name === 'string' ? fields.name.trim() : '';
  const email = typeof fields.email === 'string' ? fields.email.trim() : '';
  const message = typeof fields.message === 'string' ? fields.message.trim() : '';
  const interest = fields.interest;
  const interests = ['Farming', 'Finance & insurance', 'Public recovery', 'Research & collaboration'];
  if (!name || name.length > 120 || !email || email.length > 200 || !message || message.length > 4000) return null;
  if (!/^[^\s@\r\n]+@[^\s@\r\n]+\.[^\s@\r\n]+$/.test(email) || !interests.includes(interest)) return null;
  return { name, email, interest, message };
}

async function handleContact(request, response) {
  if (!request.headers['content-type']?.startsWith('application/json')) {
    sendJson(response, 415, 'Expected JSON');
    return;
  }
  let fields;
  try {
    fields = validFields(await readBody(request));
  } catch {
    sendJson(response, 400, 'Invalid request');
    return;
  }
  if (!fields) {
    sendJson(response, 400, 'Please check the form fields.');
    return;
  }
  if (!mailer) {
    sendJson(response, 503, 'Email is not configured.');
    return;
  }
  try {
    await mailer.sendMail({
      from: `Orbital Templars <${recipient}>`,
      to: recipient,
      replyTo: { name: fields.name, address: fields.email },
      subject: `PlowBack enquiry: ${fields.interest}`,
      text: `Name: ${fields.name}\nEmail: ${fields.email}\nInterest: ${fields.interest}\n\n${fields.message}`,
    });
    sendJson(response, 200, 'Message sent');
  } catch (error) {
    console.error('Contact email failed:', error);
    sendJson(response, 502, 'Your message could not be sent. Please try again.');
  }
}

async function serveFile(request, response, pathname) {
  let name;
  try {
    name = decodeURIComponent(pathname);
  } catch {
    sendJson(response, 400, 'Invalid path');
    return;
  }
  const file = path.resolve(root, `.${name === '/' ? '/index.html' : name}`);
  if (!file.startsWith(`${root}${path.sep}`)) {
    sendJson(response, 403, 'Forbidden');
    return;
  }
  try {
    const data = await readFile(file);
    response.writeHead(200, { 'Content-Type': mimeTypes[path.extname(file)] || 'application/octet-stream' });
    response.end(request.method === 'HEAD' ? undefined : data);
  } catch {
    sendJson(response, 404, 'Not found');
  }
}

http.createServer(async (request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  if (pathname === '/health' && request.method === 'GET') {
    return sendJson(response, mailer ? 200 : 503, mailer ? 'OK' : 'Email is not configured');
  }
  if (pathname === '/api/contact' && request.method === 'POST') return handleContact(request, response);
  if (pathname.startsWith('/api/')) return sendJson(response, 404, 'Not found');
  if (request.method !== 'GET' && request.method !== 'HEAD') return sendJson(response, 405, 'Method not allowed');
  return serveFile(request, response, pathname);
}).listen(port, '0.0.0.0', () => console.log(`Orbital Templars listening on ${port}`));
