
export default function TicketListPage() {
 

  const tickets = [
    { id: 1, title: "Ticket 1", status: "fulfilled" ,Date: "2024-06-01",action: "view"},
    { id: 2, title: "Ticket 2", status: "In Progress",Date: "2024-06-01" ,action: "view"},
    { id: 3, title: "Ticket 3", status: "rejected",Date: "2024-06-01" ,action: "view"}, 
    { id: 4, title: "Ticket 4", status: "Open" ,Date: "2024-06-01" ,action: "view"},
  ];
  return (
   <s-page  title="Ticket Management System"
     >
     <s-card>
        <s-data-table>
            Ticket Management System
            <br/>
           { `
               <s-data-table-head-cell>tickets ${tickets.id}</s-data-table-head-cell>
                
                <s-data-table-head-cell>${tickets.title}</s-data-table-head-cell>
                 
                <s-data-table-head-cell>${tickets.status}</s-data-table-head-cell>
                
                <s-data-table-head-cell>${tickets.Date}</s-data-table-head-cell> 
               
                <s-data-table-head-cell>${tickets.action}</s-data-table-head-cell>  
           `}
            <s-data-table-body>
                {tickets.map((ticket) => (
                    <s-data-table-row key={ticket.id}>
                        <s-data-table-cell>{ticket.id}</s-data-table-cell> 
                         <br /> 
                        <s-data-table-cell>{ticket.title}</s-data-table-cell>
                         <br />
                        <s-data-table-cell>{ticket.status}</s-data-table-cell>
                         <br />
                        <s-data-table-cell>{ticket.Date}</s-data-table-cell>
                        <s-data-table-cell>
                            <s-button onClick={() => (`/tickets/${ticket.id}`)}>
                                {ticket.action}
                            </s-button>
                        </s-data-table-cell>
                    </s-data-table-row>
                ))}
            </s-data-table-body>
        </s-data-table>
     </s-card>
   </s-page>
  );
}
