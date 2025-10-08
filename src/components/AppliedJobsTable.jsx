import React from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { Badge } from './ui/badge'

const AppliedJobsTable = () => {
    return (
        <div>
            <Table>
                <TableCaption>List of all the jobs you applied for</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Job Role</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead className='text-right'>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {
                        [1,2,3,4].map((item,index) => (
                            <TableRow key={index}>
                                <TableCell>11/08/2025</TableCell>
                                <TableCell>FullStack Developer</TableCell>
                                <TableCell>Google</TableCell>
                                <TableCell className='text-right'>
                                    <Badge>Accepted</Badge></TableCell>
                            </TableRow>
                        ))
                    }
                </TableBody>
            </Table>
        </div>
    )
}

export default AppliedJobsTable