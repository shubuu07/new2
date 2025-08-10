import LeadActorForm from './LeadActorForm';
import CastingTeamForm from './CastingTeamForm';
import ProductionTeamForm from './ProductionTeamForm';
import { useSelector } from 'react-redux';
import RegisterStepper from './RegisterStepper';

const RegistrationUser = () => {
    const loginDetails = useSelector((state) => state.user.loggedUserDetails)
    const formFillCheck = useSelector((state) => state.user.registerFormDetails)
    console.log("⚡️🤯 ~ RegistrationUser.jsx:9 ~ RegistrationUser ~ loginDetails:", loginDetails)
    return (
        <>
            {
                formFillCheck && formFillCheck?.formFill ? <RegisterStepper /> : <>
                    {
                        loginDetails?.role == "primary" ? <LeadActorForm type="Lead Actor" /> : loginDetails?.role == "secondary" ? <LeadActorForm type="Supporting Actor" /> : loginDetails?.role == "castingTeam" ? <CastingTeamForm /> : loginDetails?.role == "productionTeam" && <ProductionTeamForm />
                    }
                </>
            }
        </>
    );
}


export default RegistrationUser
