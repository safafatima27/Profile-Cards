import { ProfileCard } from "./ProfileCard"
import profileData from './api/data.json'

export const ProfileCardSeries = () =>{
    return(
        <ul className="grid">
            {
                profileData.map((currData) => <ProfileCard key={currData.id} data={currData} />)
            }
        </ul>
    )
}