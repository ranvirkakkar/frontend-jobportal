import React from 'react'
import { RadioGroup, RadioGroupItem } from './ui/radio-group'
import { Label } from './ui/label'

const filterData = [
    {
        filterType: "Location",
        array: ["Delhi NCR", "Bengaluru", "Gurugram", "Pune", "Hyderabad", "Mumbai"]
    },
    {
        filterType: "Industry",
        array: ['Tech', 'Finance', 'Healthcare', 'Education', 'Retail'],
    },
    {
        filterType: "Salary",
        array: ["0-60k", "61k-1lakh", "1lakh-6lakh", "6lakh-12lakh", "12lakh+",]
    },
]

const FilterCard = () => {
    return (
        <div className="w-full border rounded-md p-4 shadow-sm">
            <h1 className="font-bold text-lg">Filter Jobs</h1>
            <hr className='my-3' />
            <RadioGroup>
                {
                    filterData.map((data, i) => (
                        <div key={i} className="mb-4">
                            <h1 className="font-medium mb-2">{data.filterType}</h1>
                            {
                                data.array.map((item, j) => {
                                    return (
                                        <div key={`${data.filterType}-${j}`} className="flex items-center space-x-2 mb-1">
                                            <RadioGroupItem value={item} id={`${data.filterType}-${j}`} />
                                            <Label htmlFor={`${data.filterType}-${j}`}>{item}</Label>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    ))
                }
            </RadioGroup>
        </div>
    )
}

export default FilterCard