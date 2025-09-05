import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import './MoneyDetails.css';
import * as React from 'react';
import Box from '@mui/material/Box';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Logout from '@mui/icons-material/Logout';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend } from 'recharts';
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

const ExpenseTracker = () => {
  const [transactions, setTransactions] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Shopping');
  const [type, setType] = useState('Expense');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [filterDateFrom, setFilterDateFrom] = useState('');
  const [filterDateTo, setFilterDateTo] = useState('');
  const [activeTab, setActiveTab] = useState('transactions');

  // Income Details
  const incomeCategories = ['Salary', 'Freelancing', 'Investments', 'Affiliate Marketing', 'Gifts', 'Other Income'];

  // Expense Details
  const expenseCategories = ['Shopping', 'Food', 'Transport', 'Bills', 'Entertainment', 'Healthcare', 'Education', 'Other Expenses'];

  // categories type
  const categories = type === 'Income' ? incomeCategories : expenseCategories;

  // Calculate 
  const incomeTotal = transactions
    .filter(t => t.type === 'Income')
    .reduce((sum, transaction) => sum + parseFloat(transaction.amount), 0);

  const expensesTotal = transactions
    .filter(t => t.type === 'Expense')
    .reduce((sum, transaction) => sum + parseFloat(transaction.amount), 0);

  const balance = incomeTotal - expensesTotal;

  // Filter criteria
  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || transaction.category === filterCategory;
    const matchesType = filterType === 'All' || transaction.type === filterType;

    let matchesDate = true;
    if (filterDateFrom && transaction.date < filterDateFrom) matchesDate = false;
    if (filterDateTo && transaction.date > filterDateTo) matchesDate = false;

    return matchesSearch && matchesCategory && matchesType && matchesDate;
  });

  // Prepare data for reports
  const prepareReportData = () => {
    // Expense by category
    const expenseByCategory = {};
    const incomeByCategory = {};
    
    // Monthly data
    const monthlyData = {};
    
    filteredTransactions.forEach(transaction => {
      const monthYear = transaction.date.substring(0, 7); // YYYY-MM format
      
      if (!monthlyData[monthYear]) {
        monthlyData[monthYear] = { month: monthYear, income: 0, expense: 0 };
      }
      
      if (transaction.type === 'Income') {
        monthlyData[monthYear].income += parseFloat(transaction.amount);
        
        // Income by category
        if (!incomeByCategory[transaction.category]) {
          incomeByCategory[transaction.category] = 0;
        }
        incomeByCategory[transaction.category] += parseFloat(transaction.amount);
      } else {
        monthlyData[monthYear].expense += parseFloat(transaction.amount);
        
        // Expense by category
        if (!expenseByCategory[transaction.category]) {
          expenseByCategory[transaction.category] = 0;
        }
        expenseByCategory[transaction.category] += parseFloat(transaction.amount);
      }
    });
    
    // Convert to arrays for charts
    const expenseCategoryData = Object.keys(expenseByCategory).map(category => ({
      name: category,
      value: parseFloat(expenseByCategory[category].toFixed(2))
    }));
    
    const incomeCategoryData = Object.keys(incomeByCategory).map(category => ({
      name: category,
      value: parseFloat(incomeByCategory[category].toFixed(2))
    }));
    
    const monthlyChartData = Object.values(monthlyData).sort((a, b) => a.month.localeCompare(b.month));
    
    // Financial overview data
    const financialOverviewData = [
      { name: 'Income', value: parseFloat(incomeTotal.toFixed(2)) },
      { name: 'Expenses', value: parseFloat(expensesTotal.toFixed(2)) },
      { name: 'Balance', value: parseFloat(balance.toFixed(2)) }
    ];
    
    return {
      expenseByCategory: expenseCategoryData,
      incomeByCategory: incomeCategoryData,
      monthlyData: monthlyChartData,
      financialOverview: financialOverviewData
    };
  };
  
  const reportData = prepareReportData();
  
  // Colors for charts
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D', '#FF6B6B', '#48DBFB'];
  
  //  new transaction
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !amount) return;

    const newTransaction = {
      id: uuidv4(),
      title,
      amount: parseFloat(amount),
      category,
      type,
      date
    };

    setTransactions([newTransaction, ...transactions]);
    setTitle('');
    setAmount('');
    setCategory(type === 'Income' ? incomeCategories[0] : expenseCategories[0]);
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(transaction => transaction.id !== id));
  };

  // Clear all filters
  const clearFilters = () => {
    setSearchTerm('');
    setFilterCategory('All');
    setFilterType('All');
    setFilterDateFrom('');
    setFilterDateTo('');
  };

  // Update category when type changes
  useEffect(() => {
    setCategory(type === 'Income' ? incomeCategories[0] : expenseCategories[0]);
  }, [type]);

  // menu popup 
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const navigate = useNavigate();
  const handleClose = () => {
    Cookies.remove("authToken"); 
    navigate("/",{replace:true});
  };

  const [user, setUser] = useState(null);

  useEffect(() => {
    const local = localStorage.getItem("user");
    if (local) {
      setUser(JSON.parse(local));
    }
  }, []);

  // Custom tooltip for charts
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="label">{`${payload[0].name} : ₹${payload[0].value}`}</p>
        </div>
      );
    }
    return null;
  };

  // Render customized label for pie charts
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index, name }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="expense-tracker">
      <header className="header">
        <div className="header-content">
          <h1>Expense Tracker</h1>
          <p>Manage your finances effectively</p>
        </div>
        <div className="user-profile">
          <React.Fragment>
            <Box sx={{ display: 'flex', alignItems: 'center', textAlign: 'center' }}>
              <Tooltip title="Account settings">
                <IconButton
                  onClick={handleClick}
                  size="small"
                  sx={{ ml: 2 }}
                  aria-controls={open ? 'account-menu' : undefined}
                  aria-haspopup="true"
                  aria-expanded={open ? 'true' : undefined}
                >
                  <div className="user-avatar">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <span style={{color:"#fff"}}>Hello {user ? user.fullName : "Guest"} !</span>
                </IconButton>
              </Tooltip>
            </Box>
            <Menu
              anchorEl={anchorEl}
              id="account-menu"
              open={open}
              onClose={() => setAnchorEl(null)}  
              slotProps={{
                paper: {
                  elevation: 0,
                  sx: {
                    overflow: 'visible',
                    filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                    mt: 1.5,
                    '& .MuiAvatar-root': {
                      width: 32,
                      height: 32,
                      ml: -0.5,
                      mr: 1,
                    },
                    '&::before': {
                      content: '""',
                      display: 'block',
                      position: 'absolute',
                      top: 0,
                      right: 14,
                      width: 10,
                      height: 10,
                      bgcolor: 'background.paper',
                      transform: 'translateY(-50%) rotate(45deg)',
                      zIndex: 0,
                    },
                  },
                },
              }}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
              <MenuItem onClick={handleClose}>
                <ListItemIcon>
                  <Logout fontSize="small" />
                </ListItemIcon>
                Logout
              </MenuItem>
            </Menu>
          </React.Fragment>
        </div>
      </header>

      <div className="dashboard">
        <div className="summary-cards">
          <div className="summary-card balance">
            <div className="card-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
            </div>
            <div className="card-content">
              <h3>Total Balance</h3>
              <p className="amount">₹{balance.toFixed(2)}</p>
            </div>
          </div>

          <div className="summary-card income">
            <div className="card-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 19l7-7 3 3-7 7-3-3z" />
                <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                <path d="M2 2l7.586 7.586" />
                <circle cx="11" cy="11" r="2" />
              </svg>
            </div>
            <div className="card-content">
              <h3>Total Income</h3>
              <p className="amount">₹{incomeTotal.toFixed(2)}</p>
            </div>
          </div>

          <div className="summary-card expense">
            <div className="card-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <div className="card-content">
              <h3>Total Expenses</h3>
              <p className="amount">₹{expensesTotal.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="tab-navigation">
          <button 
            className={`tab-button ${activeTab === 'transactions' ? 'active' : ''}`}
            onClick={() => setActiveTab('transactions')}
          >
            Transactions
          </button>
          <button 
            className={`tab-button ${activeTab === 'reports' ? 'active' : ''}`}
            onClick={() => setActiveTab('reports')}
          >
            Reports
          </button>
        </div>

        {activeTab === 'transactions' ? (
          <div className="main-content">
            <div className="transaction-form-section">
              <h2>Add New Transaction</h2>
              <form onSubmit={handleSubmit} className="transaction-form">
                <div className="form-row">
                  <div className="input-group">
                    <label>Title</label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Paid Rent"
                      required
                    />
                  </div>

                  <div className="input-group">
                    <label>Amount (₹)</label>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="8500"
                      required
                      step="0.01"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="input-group">
                    <label>Type</label>
                    <div className="type-toggle">
                      <button
                        type="button"
                        className={type === 'Income' ? 'active' : ''}
                        onClick={() => setType('Income')}
                      >
                        Income
                      </button>
                      <button
                        type="button"
                        className={type === 'Expense' ? 'active' : ''}
                        onClick={() => setType('Expense')}
                      >
                        Expense
                      </button>
                    </div>
                  </div>

                  <div className="input-group">
                    <label>Category</label>
                    <select value={category} onChange={(e) => setCategory(e.target.value)}>
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div className="input-group">
                    <label>Date</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                </div>

                <button type="submit" className="add-btn">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  Add Transaction
                </button>
              </form>
            </div>

            <div className="transactions-section">
              <div className="section-header">
                <h2>Transaction History</h2>
                <div className="filters">
                  <div className="search-box">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <path d="M21 21l-4.35-4.35" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Search transactions..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>

                  <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
                    <option value="All">All Categories</option>
                    {incomeCategories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                    {expenseCategories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>

                  <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                    <option value="All">All Types</option>
                    <option value="Income">Income</option>
                    <option value='Expense'>Expense</option>
                  </select>

                  <button onClick={clearFilters} className="clear-filters">
                    Clear Filters
                  </button>
                </div>
              </div>

              <div className="transactions-list">
                {filteredTransactions.length === 0 ? (
                  <div className="empty-state">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                      <path d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                    <p>No transactions found</p>
                    <span>Add your first transaction to get started</span>
                  </div>
                ) : (
                  <div className="transactions-table">
                    <div className="table-header">
                      <div className="table-cell">Description</div>
                      <div className="table-cell">Category</div>
                      <div className="table-cell">Date</div>
                      <div className="table-cell amount-cell">Amount</div>
                      <div className="table-cell">Actions</div>
                    </div>
                    {filteredTransactions.map(transaction => (
                      <TransactionItem
                        key={transaction.id}
                        transaction={transaction}
                        onDelete={deleteTransaction}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="reports-section">
            <h2>Financial Reports</h2>
            
            <div className="reports-grid">
              <div className="report-card">
                <h3>Expenses by Category</h3>
                {reportData.expenseByCategory.length > 0 ? (
                  <div className="chart-container">
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                          data={reportData.expenseByCategory}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={renderCustomizedLabel}
                          labelLine={false}
                        >
                          {reportData.expenseByCategory.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <RechartsTooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="chart-legend">
                      {reportData.expenseByCategory.map((entry, index) => (
                        <div key={index} className="legend-item">
                          <div className="legend-color" style={{backgroundColor: COLORS[index % COLORS.length]}}></div>
                          <span className="legend-label">{entry.name}: ₹{entry.value.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="empty-chart">
                    <p>No expense data available</p>
                  </div>
                )}
              </div>
              
              <div className="report-card">
                <h3>Income by Category</h3>
                {reportData.incomeByCategory.length > 0 ? (
                  <div className="chart-container">
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                          data={reportData.incomeByCategory}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={renderCustomizedLabel}
                          labelLine={false}
                        >
                          {reportData.incomeByCategory.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <RechartsTooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="chart-legend">
                      {reportData.incomeByCategory.map((entry, index) => (
                        <div key={index} className="legend-item">
                          <div className="legend-color" style={{backgroundColor: COLORS[index % COLORS.length]}}></div>
                          <span className="legend-label">{entry.name}: ₹{entry.value.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="empty-chart">
                    <p>No income data available</p>
                  </div>
                )}
              </div>
              
              <div className="report-card full-width">
                <h3>Monthly Income vs Expenses</h3>
                {reportData.monthlyData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart
                      data={reportData.monthlyData}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <RechartsTooltip formatter={(value) => [`₹${value.toFixed(2)}`, 'Amount']} />
                      <Legend />
                      <Bar dataKey="income" fill="#10b981" name="Income" />
                      <Bar dataKey="expense" fill="#ef4444" name="Expense" />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="empty-chart">
                    <p>No monthly data available</p>
                  </div>
                )}
              </div>
              
              <div className="report-card">
                <h3>Financial Overview</h3>
                {incomeTotal > 0 || expensesTotal > 0 ? (
                  <div className="chart-container">
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                          data={reportData.financialOverview}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={renderCustomizedLabel}
                          labelLine={false}
                        >
                          <Cell key="cell-income" fill="#10b981" />
                          <Cell key="cell-expense" fill="#ef4444" />
                          <Cell key="cell-balance" fill="#3b82f6" />
                        </Pie>
                        <RechartsTooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="chart-legend">
                      <div className="legend-item">
                        <div className="legend-color" style={{backgroundColor: '#10b981'}}></div>
                        <span className="legend-label">Income: ₹{incomeTotal.toFixed(2)}</span>
                      </div>
                      <div className="legend-item">
                        <div className="legend-color" style={{backgroundColor: '#ef4444'}}></div>
                        <span className="legend-label">Expenses: ₹{expensesTotal.toFixed(2)}</span>
                      </div>
                      <div className="legend-item">
                        <div className="legend-color" style={{backgroundColor: '#3b82f6'}}></div>
                        <span className="legend-label">Balance: ₹{balance.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="empty-chart">
                    <p>No financial data available</p>
                  </div>
                )}
              </div>
            </div>
            
            <div className="summary-stats">
              <h3>Financial Summary</h3>
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-label">Total Transactions</span>
                  <span className="stat-value">{filteredTransactions.length}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Income Transactions</span>
                  <span className="stat-value">{filteredTransactions.filter(t => t.type === 'Income').length}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Expense Transactions</span>
                  <span className="stat-value">{filteredTransactions.filter(t => t.type === 'Expense').length}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Average Income</span>
                  <span className="stat-value">₹{incomeTotal > 0 ? (incomeTotal / filteredTransactions.filter(t => t.type === 'Income').length).toFixed(2) : '0.00'}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Average Expense</span>
                  <span className="stat-value">₹{expensesTotal > 0 ? (expensesTotal / filteredTransactions.filter(t => t.type === 'Expense').length).toFixed(2) : '0.00'}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const TransactionItem = ({ transaction, onDelete }) => {
  const { id, title, amount, category, type, date } = transaction;
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => onDelete(id), 300);
  };

  const formatDate = (dateString) => {
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Salary':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
        );
      case 'Freelancing':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
            <polyline points="7.5 4.21 12 6.81 16.5 4.21" />
            <polyline points="7.5 19.79 7.5 14.6 3 12" />
            <polyline points="21 12 16.5 14.6 16.5 19.79" />
            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
            <line x1="12" y1="22.08" x2="12" y2="12" />
          </svg>
        );
      case 'Investments':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
        );
      case 'Shopping':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
        );
      case 'Food':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 18a5 5 0 0 0-10 0" />
            <line x1="12" y1="2" x2="12" y2="9" />
            <line x1="15" y1="5" x2="9" y2="5" />
            <line x1="14" y1="13" x2="10" y2="13" />
            <path d="M5 22h14" />
          </svg>
        );
      case 'Transport':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="16.5" cy="17.5" r="2.5" />
            <circle cx="7.5" cy="17.5" r="2.5" />
            <path d="M5 17.5h11V16H5zM5 16V9h11v7" />
            <path d="M16 5H3v4h13V5z" />
            <line x1="14" y1="8" x2="17" y2="8" />
            <line x1="14" y1="11" x2="17" y2="11" />
          </svg>
        );
      default:
        return (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
          </svg>
        );
    }
  };

  return (
    <div className={`transaction-row ${isDeleting ? 'slide-out' : 'slide-in'} ${type.toLowerCase()}`}>
      <div className="table-cell">
        <div className="transaction-info">
          <div className="transaction-icon">
            {getCategoryIcon(category)}
          </div>
          <div className="transaction-details">
            <h4 className="transaction-title">{title}</h4>
            <span className="transaction-date-mobile">{formatDate(date)}</span>
          </div>
        </div>
      </div>
      <div className="table-cell">
        <span className="transaction-category">{category}</span>
      </div>
      <div className="table-cell">
        <span className="transaction-date">{formatDate(date)}</span>
      </div>
      <div className="table-cell amount-cell">
        <span className={`transaction-amount ${type.toLowerCase()}`}>
          ₹{amount.toFixed(2)}
        </span>
      </div>
      <div className="table-cell">
        <button onClick={handleDelete} className="delete-btn">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ExpenseTracker;