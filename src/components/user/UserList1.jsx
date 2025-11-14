import User from "./User";

const UserList1 = ({users, onRemove, onToggle}) => {
    return (
        <div>
            {
                users.map(user => (
                    <User key={user.id} user={user} onRemove={onRemove} onToggle={onToggle} />
                ))
            }
        </div>
    )
}
export default UserList1;