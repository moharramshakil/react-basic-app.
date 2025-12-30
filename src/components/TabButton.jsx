export default function TabButton({children, onSelect, isSet}){

    return(
        <li><button className={isSet ? 'active':undefined } onClick={onSelect}>{children}</button></li>
    )
}