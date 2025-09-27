# AUR Blockchain Explorer

A comprehensive blockchain explorer for the AUR network built with Next.js, TypeScript, and modern web technologies.

## Features

- Real-time block and transaction monitoring
- Address and contract exploration
- Gas price tracking with interactive charts
- Network statistics and analytics
- Smart contract interaction
- Token tracking and analytics
- Wallet connection (MetaMask, WalletConnect, Coinbase)
- IPFS document storage
- Redis caching layer
- Monitoring and alerting (Tenderly/Forta integration)

## Tech Stack

### Frontend
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts for data visualization
- **Wallet**: Wagmi + Viem for Web3 integration
- **State**: TanStack Query for server state

### Backend
- **API**: Next.js API Routes
- **Database**: SQLite (dev) / PostgreSQL (prod) with Prisma ORM
- **Blockchain**: Ethers.js v6 with WebSocket support
- **Caching**: Redis for performance optimization
- **Storage**: IPFS for document storage
- **Real-time**: Socket.io for live updates

### Blockchain & Web3
- **Network**: Ethereum Sepolia (configurable for AUR)
- **RPC**: Public endpoints with fallback support
- **Connectors**: MetaMask, WalletConnect, Coinbase Wallet
- **Monitoring**: Tenderly and Forta integration stubs

## Getting Started

1. **Clone and Install**
   ```bash
   git clone <repository>
   cd AUR-web
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp env.example .env
   # Configure your environment variables
   ```

3. **Database Setup**
   ```bash
   npm run db:push
   ```

4. **Start Development**
   ```bash
   # Terminal 1: Start Next.js dev server
   npm run dev
   
   # Terminal 2: Start blockchain sync
   npm run sync:start
   ```

5. **Access the Application**
   - Frontend: http://localhost:3000
   - API: http://localhost:3000/api
   - Database: `./dev.db` (SQLite)

## Environment Variables

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/aur_explorer?schema=public"

# Blockchain
AUR_RPC_URL="https://rpc.sepolia.org"
AUR_WS_URL=""

# External APIs
COINGECKO_API_KEY="your_coingecko_api_key"
ETHERSCAN_API_KEY="your_etherscan_api_key"

# Security
NEXTAUTH_SECRET="your_nextauth_secret"
NEXTAUTH_URL="http://localhost:3000"

# Caching & Storage
REDIS_URL="redis://localhost:6379"
IPFS_URL="https://ipfs.infura.io:5001/api/v0"

# Monitoring
TENDERLY_WEBHOOK_URL=""
FORTA_WEBHOOK_URL=""

# Wallet
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID="your_project_id"
```

## Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run sync:start`: Start blockchain synchronization
- `npm run sync:historical`: Sync historical data
- `npm run db:push`: Push database schema
- `npm run db:studio`: Open Prisma Studio
- `npm run lint`: Run ESLint

## API Endpoints

### Core Data
- `GET /api/blocks`: Get latest blocks with pagination
- `GET /api/transactions`: Get latest transactions
- `GET /api/stats`: Get network statistics
- `GET /api/tokens`: Get token information

### Search & Lookup
- `GET /api/search`: Search blocks, transactions, addresses
- `GET /api/contract/[address]`: Get contract information
- `GET /api/address/[address]`: Get address details

### Blockchain Data
- `GET /api/block/[number]`: Get specific block
- `GET /api/tx/[hash]`: Get transaction details

## Architecture

### Database Schema
- **Blocks**: Block number, hash, timestamp, gas usage
- **Transactions**: Hash, from/to, value, gas, status
- **Contracts**: Address, ABI, verification status
- **Tokens**: Address, symbol, decimals, total supply

### Caching Strategy
- Redis for frequently accessed data
- 5-minute TTL for block/transaction data
- 1-hour TTL for contract metadata
- In-memory fallback when Redis unavailable

### Monitoring Integration
- **Tenderly**: Transaction analysis and alerts
- **Forta**: Smart contract monitoring
- **Custom**: Suspicious activity detection

## Development

### Adding New Features
1. Create API route in `app/api/`
2. Add database models in `prisma/schema.prisma`
3. Update sync service in `lib/sync.ts`
4. Add UI components in `app/components/`

### Testing
```bash
npm run test        # Run test suite
npm run test:watch  # Watch mode
npm run test:coverage # Coverage report
```

## Deployment

### Production Setup
1. Set up PostgreSQL database
2. Configure Redis instance
3. Set up IPFS node (optional)
4. Configure monitoring webhooks
5. Deploy to Vercel/Netlify

### Environment Variables for Production
- Use strong secrets for `NEXTAUTH_SECRET`
- Configure production RPC endpoints
- Set up monitoring webhooks
- Use production database URLs

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Submit a pull request

## License

MIT License - see LICENSE file for details