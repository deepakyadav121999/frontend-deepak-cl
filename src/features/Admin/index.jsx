import { useEffect, useRef, useState } from 'react';
import { useGlobal } from 'reactn';
import DataTable from 'react-data-table-component';
import { FiSearch } from 'react-icons/fi';
import TopBar from './components/TopBar';
import BottomBar from './components/BottomBar';
import './Admin.sass';
import search from '../../actions/search';
import Popup from './components/Popup';

function Admin() {
  const setOver = useGlobal('over')[1];
  const [users, setUsers] = useState([]);
  const searchInput = useRef();
  const setSearchResults = useGlobal('searchResults')[1];
  const [searchText, setSearch] = useGlobal('search');
  const [popup, setPopup] = useState(null);
  const [user, setUser] = useState(null);

  const onChange = (e) => {
    setSearch(e.target.value);
    search(e.target.value)
      .then((res) => setSearchResults(res.data.users))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    search(searchText || null, 10000).then((res) => {
      setUsers(res.data.users);
    });
  }, [searchText]);

  const back = () => setOver(false);

  const columns = [
    {
      name: 'First Name',
      selector: (row) => row.firstName,
      sortable: true,
    },
    {
      name: 'Last Name',
      selector: (row) => row.lastName,
      sortable: true,
    },
    {
      name: 'Email',
      selector: (row) => row.email,
      sortable: true,
    },
    {
      name: 'Username',
      selector: (row) => row.username,
      sortable: true,
    },
    {
      name: 'Actions',
      sortable: false,
      cell: (row) => (
        <div className="data-actions">
          <a
            className="edit"
            onClick={() => {
              setUser(row);
              setPopup('edit');
            }}
          >
            Edit
          </a>
          <span className="separator">&nbsp;&nbsp;-&nbsp;&nbsp;</span>
          <a
            className="delete"
            onClick={() => {
              setUser(row);
              setPopup('delete');
            }}
          >
            Delete
          </a>
        </div>
      ),
    },
  ];

  const data = [];

  users.forEach((user) => data.push({
    id: user._id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    username: user.username,
  }));

  return (
    <div className="admin content uk-flex uk-flex-column" style={{ background: '#e8e4ff' }}>
      <TopBar back={back} />
      <div className="search-bar uk-flex uk-flex-center uk-flex-middle" style={{ 
        background: '#d4ccff', 
        border: '2px solid #7B68EE',
        padding: '10px'
      }}>
        <div className="icon" onClick={() => searchInput.current.focus()} style={{ color: '#7B68EE' }}>
          <FiSearch />
        </div>
        <div className="uk-inline search">
          <input 
            className="uk-input uk-border-pill" 
            placeholder="Search" 
            ref={searchInput} 
            onChange={onChange}
            style={{ border: '2px solid #9b87f5' }}
          />
        </div>
      </div>
      <div className="content uk-flex uk-flex-center uk-flex-middle uk-flex-column" style={{ background: '#e8e4ff' }}>
        <div className="data-table" style={{ background: '#f8f7ff' }}>
          <div className="data-create">
            <button className="uk-margin-small uk-button admin-button" onClick={() => setPopup('create')}>
              Create
            </button>
          </div>
          <DataTable
            title="Admin - Users"
            columns={columns}
            data={data}
            defaultSortField="title"
            pagination
            paginationPerPage={20}
          />
        </div>
      </div>
      <BottomBar />
      {popup && (
        <Popup
          onClose={(shouldUpdate) => {
            if (shouldUpdate) {
              search(searchText || null, 10000).then((res) => {
                setUsers(res.data.users);
              });
            }
            setPopup(null);
          }}
          user={user}
          type={popup}
        />
      )}
    </div>
  );
}

export default Admin;
