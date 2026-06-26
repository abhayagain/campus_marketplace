const Navbar = () => {
    return (
        <nav style={{ padding: '1rem', background: '#333', color: '#fff', display: 'flex', justifyContent: 'space-between' }}>
            <h2>CampusMart</h2>
            <div style={{ display: 'flex', gap: '15px' }}>
                <a href="/" style={{ color: 'white' }}>Home</a>
                <a href="/login" style={{ color: 'white' }}>Login</a>
            </div>
        </nav>
    );
};
export default Navbar;