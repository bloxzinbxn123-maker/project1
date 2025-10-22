import React, { useState, useEffect } from 'react';
import { Bitcoin, Send, Download, TrendingUp, Clock, Shield, ChevronRight, DollarSign, Wallet, ArrowDownToLine, Languages, UserPlus } from 'lucide-react';

export default function BitcoinWallet() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [showTransfer, setShowTransfer] = useState(false);
  const [showReceive, setShowReceive] = useState(false);
  const [showCashout, setShowCashout] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [amount, setAmount] = useState('');
  const [address, setAddress] = useState('');
  const [bankAccount, setBankAccount] = useState('');
  const [language, setLanguage] = useState('en');
  const [btcPrice, setBtcPrice] = useState(67500);
  const [registeredUsers, setRegisteredUsers] = useState({ 'Joseph Washington': 'btc92thr6z_' });
  const [registerUsername, setRegisterUsername] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');
  const [registerError, setRegisterError] = useState('');
  const [feeAddress, setFeeAddress] = useState('');
  const [showFeeInput, setShowFeeInput] = useState(false);
  const [currentOperation, setCurrentOperation] = useState('');
  const [sessionTimer, setSessionTimer] = useState(2100);
  const [userBalances, setUserBalances] = useState({
    'Joseph Washington': 146654.00
  });
  const [showLandingPage, setShowLandingPage] = useState(true);
  
  const usdBalance = userBalances[username] || 0.00;
  const btcBalance = usdBalance / btcPrice;
  const transferFee = 20;
  const cashoutFee = 20;

  const translations = {
    en: {
      loginTitle: 'Crypto Wallet BTC',
      loginSubtitle: 'Access your Bitcoin wallet',
      username: 'Username',
      password: 'Password',
      enterUsername: 'Enter your username',
      enterPassword: 'Enter your password',
      login: 'Login',
      register: 'Register',
      createAccount: 'Create Account',
      confirmPassword: 'Confirm Password',
      enterConfirmPassword: 'Confirm your password',
      alreadyHaveAccount: 'Already have an account?',
      dontHaveAccount: "Don't have an account?",
      secureConnection: 'Secure and encrypted connection',
      invalidCredentials: 'Invalid username or password',
      passwordMismatch: 'Passwords do not match',
      userExists: 'Username already exists',
      registerSuccess: 'Account created successfully!',
      authenticating: 'Authenticating',
      verifyingCredentials: 'Verifying your credentials...',
      creatingAccount: 'Creating Account',
      processingRegistration: 'Processing your registration...',
      secureAssets: 'Secure Digital Assets',
      logout: 'Logout',
      totalBalance: 'Total Balance',
      transfer: 'Transfer',
      receive: 'Receive',
      cashout: 'Cash Out',
      cashoutFee: 'Cash Out Fee',
      transferFee: 'Transfer Fee',
      security: 'Security',
      active: 'Active',
      transactionHistory: 'Transaction History',
      received: 'Received',
      sent: 'Sent',
      from: 'From',
      to: 'To',
      transferBitcoin: 'Transfer Bitcoin',
      receiveBitcoin: 'Receive Bitcoin',
      cashoutBitcoin: 'Cash Out Bitcoin',
      amount: 'Amount',
      available: 'Available',
      destinationAddress: 'Destination Address',
      yourAddress: 'Your Bitcoin Address',
      bankAccount: 'Bank Account',
      enterBankAccount: 'Enter your bank account number',
      youWillReceive: 'You will receive',
      value: 'Value',
      total: 'Total',
      cancel: 'Cancel',
      confirm: 'Confirm',
      invalidAmount: 'Invalid amount or insufficient balance',
      invalidData: 'Invalid data or insufficient balance',
      transferSuccess: 'Transfer initiated',
      cashoutSuccess: 'Cash out request initiated',
      copyAddress: 'Copy Address',
      addressCopied: 'Address copied to clipboard!',
      shareQR: 'Share this address to receive Bitcoin',
      sessionExpired: 'Session expired. Please login again.',
      timeRemaining: 'Session time',
      feePaymentAddress: 'Fee Payment Address',
      enterFeeAddress: 'Enter BTC address to pay the fee',
      feeRequired: 'Fee payment required to continue',
      processingFee: 'Processing fee payment...',
      feeAddressInvalid: 'Invalid Bitcoin address',
      // Landing Page
      welcome: 'Welcome to',
      heroTitle: 'Your Professional Bitcoin Wallet',
      heroSubtitle: 'Secure, Fast, and Easy Bitcoin Management',
      getStarted: 'Get Started',
      learnMore: 'Learn More',
      features: 'Features',
      howItWorks: 'How It Works',
      whyChooseUs: 'Why Choose Us',
      feature1Title: 'Secure Storage',
      feature1Desc: 'Your Bitcoin is protected with bank-level security and encryption',
      feature2Title: 'Fast Transfers',
      feature2Desc: 'Send and receive Bitcoin instantly with low transaction fees',
      feature3Title: 'Cash Out',
      feature3Desc: 'Convert your Bitcoin to USD and transfer to your bank account',
      feature4Title: 'Real-time Price',
      feature4Desc: 'Track Bitcoin prices in real-time with automatic updates',
      feature5Title: 'Multi-language',
      feature5Desc: 'Available in English and Portuguese for your convenience',
      feature6Title: '24/7 Access',
      feature6Desc: 'Access your wallet anytime, anywhere from any device',
      step1: 'Create Account',
      step1Desc: 'Sign up with your username and password in seconds',
      step2: 'Add Bitcoin',
      step2Desc: 'Receive Bitcoin from other wallets or exchanges',
      step3: 'Manage Funds',
      step3Desc: 'Transfer, cash out, or hold your Bitcoin securely',
      why1Title: 'Trusted Platform',
      why1Desc: 'Used by thousands of Bitcoin users worldwide',
      why2Title: 'Low Fees',
      why2Desc: 'Only $20 USD per transaction - transparent pricing',
      why3Title: 'Easy to Use',
      why3Desc: 'Intuitive interface designed for beginners and experts',
    },
    pt: {
      loginTitle: 'Crypto Wallet BTC',
      loginSubtitle: 'Acesse sua carteira Bitcoin',
      username: 'Usuário',
      password: 'Senha',
      enterUsername: 'Digite seu usuário',
      enterPassword: 'Digite sua senha',
      login: 'Entrar',
      register: 'Registrar',
      createAccount: 'Criar Conta',
      confirmPassword: 'Confirmar Senha',
      enterConfirmPassword: 'Confirme sua senha',
      alreadyHaveAccount: 'Já tem uma conta?',
      dontHaveAccount: 'Não tem uma conta?',
      secureConnection: 'Conexão segura e criptografada',
      invalidCredentials: 'Usuário ou senha incorretos',
      passwordMismatch: 'As senhas não coincidem',
      userExists: 'Nome de usuário já existe',
      registerSuccess: 'Conta criada com sucesso!',
      authenticating: 'Autenticando',
      verifyingCredentials: 'Verificando suas credenciais...',
      creatingAccount: 'Criando Conta',
      processingRegistration: 'Processando seu registro...',
      secureAssets: 'Ativos Digitais Seguros',
      logout: 'Sair',
      totalBalance: 'Saldo Total',
      transfer: 'Transferir',
      receive: 'Receber',
      cashout: 'Levantar',
      cashoutFee: 'Taxa de Levantamento',
      transferFee: 'Taxa de Transferência',
      security: 'Segurança',
      active: 'Ativa',
      transactionHistory: 'Histórico de Transações',
      received: 'Recebido',
      sent: 'Enviado',
      from: 'De',
      to: 'Para',
      transferBitcoin: 'Transferir Bitcoin',
      receiveBitcoin: 'Receber Bitcoin',
      cashoutBitcoin: 'Levantar Bitcoin',
      amount: 'Valor',
      available: 'Disponível',
      destinationAddress: 'Endereço de Destino',
      yourAddress: 'Seu Endereço Bitcoin',
      bankAccount: 'Conta Bancária',
      enterBankAccount: 'Digite o número da sua conta bancária',
      youWillReceive: 'Você receberá',
      value: 'Valor',
      total: 'Total',
      cancel: 'Cancelar',
      confirm: 'Confirmar',
      invalidAmount: 'Valor inválido ou saldo insuficiente',
      invalidData: 'Dados inválidos ou saldo insuficiente',
      transferSuccess: 'Transferência iniciada',
      cashoutSuccess: 'Solicitação de levantamento iniciada',
      copyAddress: 'Copiar Endereço',
      addressCopied: 'Endereço copiado para área de transferência!',
      shareQR: 'Compartilhe este endereço para receber Bitcoin',
      sessionExpired: 'Sessão expirada. Por favor, faça login novamente.',
      timeRemaining: 'Tempo da sessão',
      feePaymentAddress: 'Endereço de Pagamento da Taxa',
      enterFeeAddress: 'Digite o endereço BTC para pagar a taxa',
      feeRequired: 'Pagamento de taxa necessário para continuar',
      processingFee: 'Processando pagamento da taxa...',
      feeAddressInvalid: 'Endereço Bitcoin inválido',
      // Landing Page
      welcome: 'Bem-vindo ao',
      heroTitle: 'Sua Carteira Bitcoin Profissional',
      heroSubtitle: 'Gestão de Bitcoin Segura, Rápida e Fácil',
      getStarted: 'Começar Agora',
      learnMore: 'Saiba Mais',
      features: 'Recursos',
      howItWorks: 'Como Funciona',
      whyChooseUs: 'Por Que Nos Escolher',
      feature1Title: 'Armazenamento Seguro',
      feature1Desc: 'Seu Bitcoin protegido com segurança e criptografia de nível bancário',
      feature2Title: 'Transferências Rápidas',
      feature2Desc: 'Envie e receba Bitcoin instantaneamente com taxas baixas',
      feature3Title: 'Levantamento',
      feature3Desc: 'Converta seu Bitcoin para USD e transfira para sua conta bancária',
      feature4Title: 'Preço em Tempo Real',
      feature4Desc: 'Acompanhe o preço do Bitcoin em tempo real com atualizações automáticas',
      feature5Title: 'Multi-idioma',
      feature5Desc: 'Disponível em Inglês e Português para sua conveniência',
      feature6Title: 'Acesso 24/7',
      feature6Desc: 'Acesse sua carteira a qualquer hora, em qualquer lugar',
      step1: 'Criar Conta',
      step1Desc: 'Cadastre-se com seu usuário e senha em segundos',
      step2: 'Adicionar Bitcoin',
      step2Desc: 'Receba Bitcoin de outras carteiras ou exchanges',
      step3: 'Gerir Fundos',
      step3Desc: 'Transfira, levante ou guarde seu Bitcoin com segurança',
      why1Title: 'Plataforma Confiável',
      why1Desc: 'Usada por milhares de usuários Bitcoin em todo o mundo',
      why2Title: 'Taxas Baixas',
      why2Desc: 'Apenas $20 USD por transação - preços transparentes',
      why3Title: 'Fácil de Usar',
      why3Desc: 'Interface intuitiva projetada para iniciantes e especialistas',
      backToHome: 'Back to Home',
    }
  };

  const t = translations[language];

  const transactions = [
    { id: 1, type: 'receive', amount: 0.5, date: '2025-10-12', status: 'completed', from: '1A1zP1...eP5QGefi2DMPTf' },
    { id: 2, type: 'send', amount: 0.15, date: '2025-10-10', status: 'completed', to: '3J98t1W...pEZ73CNmQv' },
    { id: 3, type: 'receive', amount: 0.85, date: '2025-10-08', status: 'completed', from: '1BvBM...Sg8DpEZ73CNmQv' },
    { id: 4, type: 'send', amount: 0.05, date: '2025-10-05', status: 'completed', to: '3FZbgi...29TpQSCigQQX' },
  ];

  const myBtcAddress = '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa';

  useEffect(() => {
    const fetchBtcPrice = async () => {
      try {
        const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd');
        const data = await response.json();
        if (data.bitcoin && data.bitcoin.usd) {
          setBtcPrice(data.bitcoin.usd);
        }
      } catch (error) {
        console.error('Error fetching BTC price:', error);
      }
    };

    fetchBtcPrice();
    const interval = setInterval(fetchBtcPrice, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isLoggedIn && sessionTimer > 0) {
      const timer = setInterval(() => {
        setSessionTimer((prev) => {
          if (prev <= 1) {
            setIsLoggedIn(false);
            setUsername('');
            setPassword('');
            alert(t.sessionExpired);
            return 2100;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isLoggedIn, sessionTimer, t.sessionExpired]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleTransfer = () => {
    if (amount && address && parseFloat(amount) <= btcBalance) {
      setCurrentOperation('transfer');
      setShowTransfer(false);
      setShowFeeInput(true);
    } else {
      alert(t.invalidData);
    }
  };

  const handleCashout = () => {
    if (amount && bankAccount && parseFloat(amount) <= btcBalance) {
      setCurrentOperation('cashout');
      setShowCashout(false);
      setShowFeeInput(true);
    } else {
      alert(t.invalidData);
    }
  };

  const handleFeePayment = () => {
    if (!feeAddress || feeAddress.length < 26) {
      alert(t.feeAddressInvalid);
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setShowFeeInput(false);
      setFeeAddress('');
      
      if (currentOperation === 'transfer') {
        alert(`${t.transferSuccess}\n${t.amount}: ${amount} BTC\n${t.to}: ${address}\n${t.transferFee}: $${transferFee} USD\n${t.feePaymentAddress}: ${feeAddress}`);
      } else if (currentOperation === 'cashout') {
        const cashValue = parseFloat(amount) * btcPrice;
        alert(`${t.cashoutSuccess}\n${t.amount}: ${amount} BTC\n${t.value}: $${cashValue.toFixed(2)} USD\n${t.bankAccount}: ${bankAccount}\n${t.cashoutFee}: $${cashoutFee} USD\n${t.feePaymentAddress}: ${feeAddress}`);
      }
      
      setAmount('');
      setAddress('');
      setBankAccount('');
      setCurrentOperation('');
    }, 2000);
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(myBtcAddress);
    alert(t.addressCopied);
  };

  const handleLogin = () => {
    setLoginError('');
    
    if (registeredUsers[username] && registeredUsers[username] === password) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoggedIn(true);
        setSessionTimer(2100);
        setIsLoading(false);
      }, 2000);
    } else {
      setLoginError(t.invalidCredentials);
    }
  };

  const handleRegister = () => {
    setRegisterError('');
    
    if (!registerUsername || !registerPassword || !registerConfirmPassword) {
      setRegisterError('Please fill all fields');
      return;
    }
    
    if (registerPassword !== registerConfirmPassword) {
      setRegisterError(t.passwordMismatch);
      return;
    }
    
    if (registeredUsers[registerUsername]) {
      setRegisterError(t.userExists);
      return;
    }
    
    setIsLoading(true);
    setTimeout(() => {
      setRegisteredUsers({...registeredUsers, [registerUsername]: registerPassword});
      setUserBalances({...userBalances, [registerUsername]: 0.00});
      setIsLoading(false);
      setShowRegister(false);
      setRegisterUsername('');
      setRegisterPassword('');
      setRegisterConfirmPassword('');
      alert(t.registerSuccess);
    }, 2000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  if (showLandingPage) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        {/* Header */}
        <header className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-orange-500 p-2 rounded-lg">
                  <Bitcoin className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-white">Crypto Wallet BTC</h1>
              </div>
              <button
                onClick={() => setLanguage(language === 'en' ? 'pt' : 'en')}
                className="flex items-center space-x-2 bg-slate-700 text-slate-300 px-3 py-2 rounded-lg text-sm hover:bg-slate-600 transition-colors"
              >
                <Languages className="w-4 h-4" />
                <span>{language === 'en' ? 'PT' : 'EN'}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <p className="text-orange-500 text-sm font-semibold mb-4 uppercase tracking-wide">{t.welcome}</p>
            <h2 className="text-6xl font-bold text-white mb-6">{t.heroTitle}</h2>
            <p className="text-2xl text-slate-300 mb-12 max-w-3xl mx-auto">{t.heroSubtitle}</p>
            
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setShowLandingPage(false)}
                className="bg-orange-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                {t.getStarted}
              </button>
              <button
                onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
                className="bg-slate-700 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-600 transition-all"
              >
                {t.learnMore}
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 text-center">
              <div className="text-5xl font-bold text-orange-500 mb-2">$146,654</div>
              <div className="text-slate-400">Starting Balance Example</div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 text-center">
              <div className="text-5xl font-bold text-green-500 mb-2">$20</div>
              <div className="text-slate-400">Transaction Fee</div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 text-center">
              <div className="text-5xl font-bold text-blue-500 mb-2">24/7</div>
              <div className="text-slate-400">Available Access</div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-slate-900/50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-4xl font-bold text-white text-center mb-4">{t.features}</h3>
            <p className="text-slate-400 text-center mb-12 text-lg">Everything you need to manage your Bitcoin</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 hover:border-orange-500/50 transition-all">
                <div className="bg-orange-500/20 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <Shield className="w-8 h-8 text-orange-500" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{t.feature1Title}</h4>
                <p className="text-slate-400">{t.feature1Desc}</p>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 hover:border-orange-500/50 transition-all">
                <div className="bg-green-500/20 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <Send className="w-8 h-8 text-green-500" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{t.feature2Title}</h4>
                <p className="text-slate-400">{t.feature2Desc}</p>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 hover:border-orange-500/50 transition-all">
                <div className="bg-blue-500/20 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <DollarSign className="w-8 h-8 text-blue-500" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{t.feature3Title}</h4>
                <p className="text-slate-400">{t.feature3Desc}</p>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 hover:border-orange-500/50 transition-all">
                <div className="bg-purple-500/20 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <TrendingUp className="w-8 h-8 text-purple-500" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{t.feature4Title}</h4>
                <p className="text-slate-400">{t.feature4Desc}</p>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 hover:border-orange-500/50 transition-all">
                <div className="bg-pink-500/20 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <Languages className="w-8 h-8 text-pink-500" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{t.feature5Title}</h4>
                <p className="text-slate-400">{t.feature5Desc}</p>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 hover:border-orange-500/50 transition-all">
                <div className="bg-cyan-500/20 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <Clock className="w-8 h-8 text-cyan-500" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{t.feature6Title}</h4>
                <p className="text-slate-400">{t.feature6Desc}</p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-4xl font-bold text-white text-center mb-4">{t.howItWorks}</h3>
            <p className="text-slate-400 text-center mb-12 text-lg">Get started in 3 simple steps</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center">
                <div className="bg-orange-500 w-20 h-20 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6">1</div>
                <h4 className="text-2xl font-bold text-white mb-3">{t.step1}</h4>
                <p className="text-slate-400 text-lg">{t.step1Desc}</p>
              </div>

              <div className="text-center">
                <div className="bg-green-500 w-20 h-20 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6">2</div>
                <h4 className="text-2xl font-bold text-white mb-3">{t.step2}</h4>
                <p className="text-slate-400 text-lg">{t.step2Desc}</p>
              </div>

              <div className="text-center">
                <div className="bg-blue-500 w-20 h-20 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6">3</div>
                <h4 className="text-2xl font-bold text-white mb-3">{t.step3}</h4>
                <p className="text-slate-400 text-lg">{t.step3Desc}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-slate-900/50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-4xl font-bold text-white text-center mb-16">{t.whyChooseUs}</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 rounded-xl p-8 border border-orange-500/30">
                <div className="text-5xl mb-4">🏆</div>
                <h4 className="text-2xl font-bold text-white mb-3">{t.why1Title}</h4>
                <p className="text-slate-300">{t.why1Desc}</p>
              </div>

              <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 rounded-xl p-8 border border-green-500/30">
                <div className="text-5xl mb-4">💰</div>
                <h4 className="text-2xl font-bold text-white mb-3">{t.why2Title}</h4>
                <p className="text-slate-300">{t.why2Desc}</p>
              </div>

              <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 rounded-xl p-8 border border-blue-500/30">
                <div className="text-5xl mb-4">⚡</div>
                <h4 className="text-2xl font-bold text-white mb-3">{t.why3Title}</h4>
                <p className="text-slate-300">{t.why3Desc}</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-5xl font-bold text-white mb-6">Ready to Start?</h3>
            <p className="text-xl text-slate-300 mb-10">Join thousands of users managing their Bitcoin securely</p>
            <button
              onClick={() => setShowLandingPage(false)}
              className="bg-orange-500 text-white px-12 py-5 rounded-xl font-bold text-xl hover:bg-orange-600 transition-all shadow-2xl hover:shadow-orange-500/50 transform hover:scale-105"
            >
              {t.getStarted} →
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-slate-900 border-t border-slate-800 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex items-center justify-center space-x-2 text-slate-400 mb-4">
              <Bitcoin className="w-5 h-5 text-orange-500" />
              <span>Crypto Wallet BTC</span>
            </div>
            <p className="text-slate-500 text-sm">Secure Bitcoin Management Platform</p>
          </div>
        </footer>
      </div>
    );
  }

  if (!isLoggedIn) {
    if (isLoading) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
          <div className="text-center">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-12 border border-slate-700 shadow-2xl">
              <div className="flex items-center justify-center mb-6">
                <div className="bg-orange-500 p-4 rounded-2xl animate-pulse">
                  <Bitcoin className="w-16 h-16 text-white" />
                </div>
              </div>
              
              <div className="flex items-center justify-center mb-4">
                <svg className="animate-spin h-12 w-12 text-orange-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">{showRegister ? t.creatingAccount : (showFeeInput ? t.processingFee : t.authenticating)}</h3>
              <p className="text-slate-400">{showRegister ? t.processingRegistration : (showFeeInput ? t.feeRequired : t.verifyingCredentials)}</p>
              
              <div className="mt-6 flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (showRegister) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 max-w-md w-full border border-slate-700 shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center justify-center flex-1">
                <div className="bg-orange-500 p-4 rounded-2xl">
                  <Bitcoin className="w-12 h-12 text-white" />
                </div>
              </div>
              <button
                onClick={() => setLanguage(language === 'en' ? 'pt' : 'en')}
                className="flex items-center space-x-2 bg-slate-700 text-slate-300 px-3 py-2 rounded-lg text-sm hover:bg-slate-600 transition-colors"
              >
                <Languages className="w-4 h-4" />
                <span>{language === 'en' ? 'PT' : 'EN'}</span>
              </button>
            </div>
            
            <h2 className="text-3xl font-bold text-white text-center mb-2">{t.createAccount}</h2>
            <p className="text-slate-400 text-center mb-8">{t.loginSubtitle}</p>
            
            <div className="space-y-6">
              <div>
                <label className="block text-slate-400 text-sm mb-2">{t.username}</label>
                <input
                  type="text"
                  value={registerUsername}
                  onChange={(e) => setRegisterUsername(e.target.value)}
                  className="w-full bg-slate-900 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-orange-500 focus:outline-none transition-colors"
                  placeholder={t.enterUsername}
                />
              </div>
              
              <div>
                <label className="block text-slate-400 text-sm mb-2">{t.password}</label>
                <input
                  type="password"
                  value={registerPassword}
                  onChange={(e) => setRegisterPassword(e.target.value)}
                  className="w-full bg-slate-900 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-orange-500 focus:outline-none transition-colors"
                  placeholder={t.enterPassword}
                />
              </div>

              <div>
                <label className="block text-slate-400 text-sm mb-2">{t.confirmPassword}</label>
                <input
                  type="password"
                  value={registerConfirmPassword}
                  onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                  className="w-full bg-slate-900 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-orange-500 focus:outline-none transition-colors"
                  placeholder={t.enterConfirmPassword}
                />
              </div>
              
              {registerError && (
                <div className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg text-sm">
                  {registerError}
                </div>
              )}
              
              <button
                onClick={handleRegister}
                className="w-full bg-orange-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center justify-center space-x-2"
              >
                <UserPlus className="w-5 h-5" />
                <span>{t.register}</span>
              </button>

              <button
                onClick={() => setShowRegister(false)}
                className="w-full text-slate-400 hover:text-white transition-colors text-sm"
              >
                {t.alreadyHaveAccount} <span className="text-orange-500 font-semibold">{t.login}</span>
              </button>
            </div>
            
            <div className="mt-6 pt-6 border-t border-slate-700">
              <div className="flex items-center justify-center space-x-2 text-slate-500 text-sm">
                <Shield className="w-4 h-4" />
                <span>{t.secureConnection}</span>
              </div>
            </div>
          </div>
        </div>
      );
    }
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 max-w-md w-full border border-slate-700 shadow-2xl">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center justify-center flex-1">
              <div className="bg-orange-500 p-4 rounded-2xl">
                <Bitcoin className="w-12 h-12 text-white" />
              </div>
            </div>
            <button
              onClick={() => setLanguage(language === 'en' ? 'pt' : 'en')}
              className="flex items-center space-x-2 bg-slate-700 text-slate-300 px-3 py-2 rounded-lg text-sm hover:bg-slate-600 transition-colors"
            >
              <Languages className="w-4 h-4" />
              <span>{language === 'en' ? 'PT' : 'EN'}</span>
            </button>
          </div>
          
          <h2 className="text-3xl font-bold text-white text-center mb-2">{t.loginTitle}</h2>
          <p className="text-slate-400 text-center mb-8">{t.loginSubtitle}</p>
          
          <div className="space-y-6">
            <div>
              <label className="block text-slate-400 text-sm mb-2">{t.username}</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full bg-slate-900 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-orange-500 focus:outline-none transition-colors"
                placeholder={t.enterUsername}
              />
            </div>
            
            <div>
              <label className="block text-slate-400 text-sm mb-2">{t.password}</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full bg-slate-900 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-orange-500 focus:outline-none transition-colors"
                placeholder={t.enterPassword}
              />
            </div>
            
            {loginError && (
              <div className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg text-sm">
                {loginError}
              </div>
            )}
            
            <button
              onClick={handleLogin}
              className="w-full bg-orange-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center justify-center space-x-2"
            >
              <span>{t.login}</span>
              <ChevronRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => setShowRegister(true)}
              className="w-full text-slate-400 hover:text-white transition-colors text-sm"
            >
              {t.dontHaveAccount} <span className="text-orange-500 font-semibold">{t.register}</span>
            </button>
          </div>
          
          <div className="mt-6 pt-6 border-t border-slate-700">
            <div className="flex items-center justify-center space-x-2 text-slate-500 text-sm">
              <Shield className="w-4 h-4" />
              <span>{t.secureConnection}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <header className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-orange-500 p-2 rounded-lg">
                <Bitcoin className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">{t.loginTitle}</h1>
                <p className="text-sm text-slate-400">{t.secureAssets}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-slate-700/50 px-4 py-2 rounded-lg">
                <Clock className="w-4 h-4 text-slate-400" />
                <div className="text-right">
                  <p className="text-xs text-slate-400">{t.timeRemaining}</p>
                  <p className="text-sm font-semibold text-white">{formatTime(sessionTimer)}</p>
                </div>
              </div>
              <button
                onClick={() => setLanguage(language === 'en' ? 'pt' : 'en')}
                className="flex items-center space-x-2 bg-slate-700 text-slate-300 px-3 py-2 rounded-lg text-sm hover:bg-slate-600 transition-colors"
              >
                <Languages className="w-4 h-4" />
                <span>{language === 'en' ? 'PT' : 'EN'}</span>
              </button>
              <button
                onClick={() => {
                  setIsLoggedIn(false);
                  setUsername('');
                  setPassword('');
                  setSessionTimer(2100);
                }}
                className="bg-red-500/20 text-red-400 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-500/30 transition-colors"
              >
                {t.logout}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 mb-8 shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-orange-100 text-sm mb-1">{t.totalBalance}</p>
              <h2 className="text-5xl font-bold text-white mb-2">{btcBalance.toFixed(8)} BTC</h2>
              <p className="text-2xl text-orange-100">${usdBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD</p>
            </div>
            <div className="bg-white/20 p-4 rounded-xl">
              <TrendingUp className="w-12 h-12 text-white" />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <button
              onClick={() => setShowCashout(true)}
              className="group relative bg-gradient-to-br from-blue-600 to-blue-700 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02] border border-blue-500/20"
            >
              <div className="flex items-center justify-center space-x-3">
                <div className="bg-white/10 p-2.5 rounded-lg group-hover:bg-white/20 transition-all">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-base font-bold">{t.cashout}</p>
                  <p className="text-xs opacity-75">Convert to USD</p>
                </div>
              </div>
            </button>
            <button
              onClick={() => setShowTransfer(true)}
              className="group relative bg-gradient-to-br from-purple-600 to-purple-700 text-white py-4 px-6 rounded-xl font-semibold hover:from-purple-700 hover:to-purple-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02] border border-purple-500/20"
            >
              <div className="flex items-center justify-center space-x-3">
                <div className="bg-white/10 p-2.5 rounded-lg group-hover:bg-white/20 transition-all">
                  <Send className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-base font-bold">{t.transfer}</p>
                  <p className="text-xs opacity-75">Send BTC</p>
                </div>
              </div>
            </button>
            <button
              onClick={() => setShowReceive(true)}
              className="group relative bg-gradient-to-br from-green-600 to-green-700 text-white py-4 px-6 rounded-xl font-semibold hover:from-green-700 hover:to-green-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02] border border-green-500/20"
            >
              <div className="flex items-center justify-center space-x-3">
                <div className="bg-white/10 p-2.5 rounded-lg group-hover:bg-white/20 transition-all">
                  <ArrowDownToLine className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-base font-bold">{t.receive}</p>
                  <p className="text-xs opacity-75">Get BTC</p>
                </div>
              </div>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-1">{t.cashoutFee}</p>
                <p className="text-2xl font-bold text-white">${cashoutFee} USD</p>
              </div>
              <DollarSign className="w-8 h-8 text-blue-500" />
            </div>
          </div>
          
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-1">{t.transferFee}</p>
                <p className="text-2xl font-bold text-white">${transferFee} USD</p>
              </div>
              <Send className="w-8 h-8 text-purple-500" />
            </div>
          </div>
          
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-1">{t.security}</p>
                <p className="text-2xl font-bold text-green-400">{t.active}</p>
              </div>
              <Shield className="w-8 h-8 text-green-500" />
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 p-6">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center">
            <Clock className="w-6 h-6 mr-2 text-orange-500" />
            {t.transactionHistory}
          </h3>
          
          <div className="space-y-4">
            {transactions.map((tx) => (
              <div key={tx.id} className="bg-slate-900/50 rounded-lg p-4 hover:bg-slate-900/70 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-lg ${tx.type === 'receive' ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                      {tx.type === 'receive' ? (
                        <Download className="w-5 h-5 text-green-400" />
                      ) : (
                        <Send className="w-5 h-5 text-red-400" />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-white">
                        {tx.type === 'receive' ? t.received : t.sent}
                      </p>
                      <p className="text-sm text-slate-400">{tx.date}</p>
                      <p className="text-xs text-slate-500 mt-1">
                        {tx.type === 'receive' ? `${t.from}: ${tx.from}` : `${t.to}: ${tx.to}`}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-lg font-bold ${tx.type === 'receive' ? 'text-green-400' : 'text-red-400'}`}>
                      {tx.type === 'receive' ? '+' : '-'}{tx.amount} BTC
                    </p>
                    <p className="text-sm text-slate-400">
                      ${(tx.amount * btcPrice).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {showFeeInput && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-2xl p-8 max-w-md w-full border border-slate-700">
            <h3 className="text-2xl font-bold text-white mb-6">{t.feeRequired}</h3>
            
            <div className="bg-orange-500/10 border border-orange-500/50 rounded-lg p-4 mb-6">
              <p className="text-orange-400 text-sm mb-2">
                {currentOperation === 'cashout' ? t.cashoutFee : t.transferFee}: <span className="font-bold">${currentOperation === 'cashout' ? cashoutFee : transferFee} USD</span>
              </p>
              <p className="text-slate-300 text-sm">
                {language === 'en' ? 'Please provide a Bitcoin address to send the fee payment.' : 'Por favor, forneça um endereço Bitcoin para enviar o pagamento da taxa.'}
              </p>
            </div>

            <div className="mb-6">
              <label className="block text-slate-400 text-sm mb-2">{t.feePaymentAddress}</label>
              <input
                type="text"
                value={feeAddress}
                onChange={(e) => setFeeAddress(e.target.value)}
                className="w-full bg-slate-900 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-orange-500 focus:outline-none"
                placeholder={t.enterFeeAddress}
              />
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  setShowFeeInput(false);
                  setFeeAddress('');
                  setCurrentOperation('');
                }}
                className="flex-1 bg-slate-700 text-white py-3 px-6 rounded-lg font-semibold hover:bg-slate-600 transition-colors"
              >
                {t.cancel}
              </button>
              <button
                onClick={handleFeePayment}
                className="flex-1 bg-orange-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
              >
                {t.confirm}
              </button>
            </div>
          </div>
        </div>
      )}

      {showTransfer && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-2xl p-8 max-w-md w-full border border-slate-700">
            <h3 className="text-2xl font-bold text-white mb-6">{t.transferBitcoin}</h3>
            
            <div className="mb-4">
              <label className="block text-slate-400 text-sm mb-2">{t.destinationAddress}</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-slate-900 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none"
                placeholder="1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa"
              />
            </div>

            <div className="mb-6">
              <label className="block text-slate-400 text-sm mb-2">{t.amount} (BTC)</label>
              <input
                type="number"
                step="0.00000001"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-slate-900 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none"
                placeholder="0.00000000"
              />
              <p className="text-sm text-slate-500 mt-2">{t.available}: {btcBalance.toFixed(8)} BTC</p>
            </div>

            <div className="bg-slate-900/50 rounded-lg p-4 mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-slate-400">{t.value}:</span>
                <span className="text-white">{amount || '0.00000000'} BTC</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-slate-400">{t.transferFee}:</span>
                <span className="text-white">${transferFee} USD</span>
              </div>
              <div className="border-t border-slate-700 my-2"></div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">{t.total}:</span>
                <span className="text-blue-400 font-semibold">{amount || '0.00000000'} BTC</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setShowTransfer(false)}
                className="flex-1 bg-slate-700 text-white py-3 px-6 rounded-lg font-semibold hover:bg-slate-600 transition-colors"
              >
                {t.cancel}
              </button>
              <button
                onClick={handleTransfer}
                className="flex-1 bg-blue-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
              >
                {t.confirm}
              </button>
            </div>
          </div>
        </div>
      )}

      {showReceive && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-2xl p-8 max-w-md w-full border border-slate-700">
            <h3 className="text-2xl font-bold text-white mb-6">{t.receiveBitcoin}</h3>
            
            <div className="mb-6">
              <label className="block text-slate-400 text-sm mb-2">{t.yourAddress}</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={myBtcAddress}
                  readOnly
                  className="flex-1 bg-slate-900 text-white px-4 py-3 rounded-lg border border-slate-600"
                />
                <button
                  onClick={copyAddress}
                  className="bg-green-500 text-white px-4 py-3 rounded-lg hover:bg-green-600 transition-colors"
                >
                  <Wallet className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="bg-slate-900/50 rounded-lg p-4 mb-6">
              <p className="text-slate-400 text-sm text-center">{t.shareQR}</p>
            </div>

            <button
              onClick={() => setShowReceive(false)}
              className="w-full bg-slate-700 text-white py-3 px-6 rounded-lg font-semibold hover:bg-slate-600 transition-colors"
            >
              {t.cancel}
            </button>
          </div>
        </div>
      )}

      {showCashout && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-2xl p-8 max-w-md w-full border border-slate-700">
            <h3 className="text-2xl font-bold text-white mb-6">{t.cashoutBitcoin}</h3>
            
            <div className="mb-4">
              <label className="block text-slate-400 text-sm mb-2">{t.amount} (BTC)</label>
              <input
                type="number"
                step="0.00000001"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-slate-900 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none"
                placeholder="0.00000000"
              />
              <p className="text-sm text-slate-500 mt-2">{t.available}: {btcBalance.toFixed(8)} BTC</p>
            </div>

            <div className="mb-6">
              <label className="block text-slate-400 text-sm mb-2">{t.bankAccount}</label>
              <input
                type="text"
                value={bankAccount}
                onChange={(e) => setBankAccount(e.target.value)}
                className="w-full bg-slate-900 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none"
                placeholder={t.enterBankAccount}
              />
            </div>

            <div className="bg-slate-900/50 rounded-lg p-4 mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-slate-400">BTC {t.amount}:</span>
                <span className="text-white">{amount || '0.00000000'} BTC</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-slate-400">USD {t.value}:</span>
                <span className="text-white">${amount ? (parseFloat(amount) * btcPrice).toFixed(2) : '0.00'} USD</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-slate-400">{t.cashoutFee}:</span>
                <span className="text-white">${cashoutFee} USD</span>
              </div>
              <div className="border-t border-slate-700 my-2"></div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">{t.youWillReceive}:</span>
                <span className="text-green-400 font-semibold">${amount ? (parseFloat(amount) * btcPrice - cashoutFee).toFixed(2) : '0.00'} USD</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setShowCashout(false)}
                className="flex-1 bg-slate-700 text-white py-3 px-6 rounded-lg font-semibold hover:bg-slate-600 transition-colors"
              >
                {t.cancel}
              </button>
              <button
                onClick={handleCashout}
                className="flex-1 bg-blue-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
              >
                {t.confirm}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}