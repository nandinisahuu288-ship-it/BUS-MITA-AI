export default function StatCard({
    label,
    value,
    change,
    icon: Icon
}) {

    return (

        <article className="stat-card">

            <div className="stat-top">

                <span>{label}</span>

                {Icon && <Icon size={20} />}

            </div>

            <strong>{value}</strong>

            <small>{change}</small>

        </article>

    );

}
