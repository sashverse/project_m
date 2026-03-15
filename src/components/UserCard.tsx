const UserCard = (props:any) => {
    const {name, age} = props.item;
    return(
        <>
        <p>{name}</p>
        <p>{age}</p>
        </>
    )
};

export default UserCard;