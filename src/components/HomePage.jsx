import React, { useState } from 'react';


const HomePage = () => {


  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
  

 
      <div className="pt-24 pb-16 bg-gradient-to-br from-blue-50 via-white to-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
         
            <div className="lg:w-1/2 space-y-6">
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold tracking-wide uppercase">
                #1 Trusted Health Partner
              </span>
              <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
                Complete Health Protection for <span className="text-blue-600">You & Your Family</span>
              </h1>
              <p className="text-lg text-gray-600">
                Cashless treatment at 10,000+ hospitals. Claims settled in under 30 minutes. Starting at just ₹15/day.
              </p>
              
              <div className="flex gap-8 pt-4">
                <div>
                  <p className="text-3xl font-bold text-gray-900">10M+</p>
                  <p className="text-sm text-gray-500">Lives Covered</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">98%</p>
                  <p className="text-sm text-gray-500">Claim Ratio</p>
                </div>
              </div>
            </div>

          

          </div>
        </div>
      </div>


    </div>
  )
}

export default HomePage